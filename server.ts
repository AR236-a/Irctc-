import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Express
const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-safe Google GenAI client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    try {
      genAIClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (err) {
      console.warn('Failed to initialize Google GenAI client:', err);
    }
  }
  return genAIClient;
}

// Supported free-tier friendly Gemini models (per gemini-api guidelines)
const GEMINI_TEXT_MODELS = ['gemini-helium', 'gemini-3.5-flash-lite'] as const;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_CACHE_ENTRIES = 100;
const DEFAULT_QUOTA_COOLDOWN_MS = 15 * 60 * 1000; // 15 minutes
const MAX_QUOTA_COOLDOWN_MS = 60 * 60 * 1000; // cap at 60 minutes
const TRANSIENT_COOLDOWN_MS = 60 * 1000; // 60 seconds for 503

const geminiResponseCache = new Map<string, { value: unknown; expiresAt: number }>();
const modelCooldownUntil = new Map<string, { until: number; reason: 'quota' | 'transient' }>();

function getCachedValue<T>(key: string): T | null {
  const entry = geminiResponseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    geminiResponseCache.delete(key);
    return null;
  }
  return entry.value as T;
}

function setCachedValue<T>(key: string, value: T): void {
  if (geminiResponseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = geminiResponseCache.keys().next().value;
    if (oldestKey !== undefined) {
      geminiResponseCache.delete(oldestKey);
    }
  }
  geminiResponseCache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

function extractErrorMeta(err: unknown): {
  status?: number;
  isQuota: boolean;
  isTransient: boolean;
  retryDelayMs?: number;
  shortMessage: string;
} {
  const raw = err instanceof Error ? err.message : String(err || '');
  const status = (err as { status?: number; code?: number })?.status ?? (err as { code?: number })?.code;
  const lower = raw.toLowerCase();
  const isQuota =
    status === 429 ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota exceeded') ||
    lower.includes('"code":429');
  const isTransient =
    status === 503 ||
    lower.includes('unavailable') ||
    lower.includes('high demand') ||
    lower.includes('"code":503');

  let retryDelayMs: number | undefined;
  const retryMatch = raw.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
  if (retryMatch) {
    retryDelayMs = Math.min(MAX_QUOTA_COOLDOWN_MS, Math.max(60_000, Number(retryMatch[1]) * 1000));
  }

  let shortMessage = raw.replace(/\s+/g, ' ').trim();
  if (shortMessage.length > 180) {
    shortMessage = shortMessage.slice(0, 177) + '...';
  }
  return { status, isQuota, isTransient, retryDelayMs, shortMessage };
}

interface GeminiTextResult {
  text: string | null;
  model: string | null;
  quotaExceeded: boolean;
  notice?: string;
}

async function runGeminiInteraction(options: {
  input: string;
  systemInstruction: string;
  jsonSchema?: Record<string, unknown>;
  thinkingLevel?: 'minimal' | 'low' | 'medium';
}): Promise<GeminiTextResult> {
  const ai = getGenAI();
  if (!ai || !process.env.GEMINI_API_KEY) {
    return { text: null, model: null, quotaExceeded: false };
  }

  const now = Date.now();
  let sawQuota = false;

  for (const modelName of GEMINI_TEXT_MODELS) {
    const cooldown = modelCooldownUntil.get(modelName);
    if (cooldown && cooldown.until > now) {
      if (cooldown.reason === 'quota') sawQuota = true;
      continue;
    }

    try {
      const responseFormat = options.jsonSchema
        ? {
            type: 'text' as const,
            mime_type: 'application/json' as const,
            schema: options.jsonSchema,
          }
        : undefined;

      const interaction = await ai.interactions.create({
        model: modelName,
        input: options.input,
        system_instruction: options.systemInstruction,
        store: false,
        ...(options.thinkingLevel ? { generation_config: { thinking_level: options.thinkingLevel } } : {}),
        ...(responseFormat ? { response_format: responseFormat } : {}),
      });

      const text = interaction.output_text?.trim() || null;
      if (text) {
        modelCooldownUntil.delete(modelName);
        return { text, model: modelName, quotaExceeded: false };
      }
    } catch (err) {
      const meta = extractErrorMeta(err);
      if (meta.isQuota) {
        sawQuota = true;
        const waitMs = meta.retryDelayMs ?? DEFAULT_QUOTA_COOLDOWN_MS;
        modelCooldownUntil.set(modelName, { until: Date.now() + waitMs, reason: 'quota' });
        console.warn(
          `[Gemini] Quota reached on ${modelName} (429 RESOURCE_EXHAUSTED); cooling down for ${Math.round(waitMs / 60000)}m.`
        );
      } else if (meta.isTransient) {
        modelCooldownUntil.set(modelName, { until: Date.now() + TRANSIENT_COOLDOWN_MS, reason: 'transient' });
        console.warn(`[Gemini] ${modelName} temporarily unavailable (503); cooling down for 60s.`);
      } else {
        console.warn(`[Gemini] ${modelName} request failed: ${meta.shortMessage}`);
      }
    }
  }

  return {
    text: null,
    model: null,
    quotaExceeded: sawQuota,
    notice: sawQuota
      ? 'Gemini free-tier daily quota reached. Showing route-matched results; attach a billing-enabled API key in Settings > Secrets to increase quota.'
      : undefined,
  };
}

// In-memory persistent state for simulated live environment
const activeSeatAlerts: Array<{
  id: string;
  trainNumber: string;
  trainName: string;
  coachClass: string;
  targetStatus: string;
  createdAt: string;
  triggered: boolean;
}> = [];

// API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString(), railwayTime: 'IST' });
});

// Dynamic Fare Calculation Helper
app.post('/api/fares/dynamic-update', (req, res) => {
  const { trainNumber, coachClass, quota, baseFare, currentOccupancyRate } = req.body;
  
  // Real Indian Railways dynamic pricing algorithm simulation:
  // Base 10-20% slabs increase by 10% for every 10% of seats sold (up to 1.5x cap for Rajdhani/Duronto/Shatabdi)
  const occupancy = currentOccupancyRate || 0.65;
  let dynamicMultiplier = 1.0;
  
  if (quota === 'PT') {
    // Premium Tatkal dynamic surge starts from 1.3x up to 2.2x
    dynamicMultiplier = 1.3 + (occupancy * 0.9);
  } else if (quota === 'TQ') {
    // Tatkal fixed slab surge
    dynamicMultiplier = 1.25;
  } else {
    // Regular Dynamic Pricing (Flexi Fare Scheme)
    if (occupancy > 0.8) {
      dynamicMultiplier = 1.4;
    } else if (occupancy > 0.6) {
      dynamicMultiplier = 1.25;
    } else if (occupancy > 0.4) {
      dynamicMultiplier = 1.1;
    }
  }

  const calculatedSurge = Math.round(baseFare * (dynamicMultiplier - 1.0));
  const totalCalculatedFare = Math.round(baseFare * dynamicMultiplier);
  const gst = ['1A', '2A', '3A', '3E', 'CC', 'EC', 'EV'].includes(coachClass) ? Math.round(totalCalculatedFare * 0.05) : 0;
  const reservationFee = ['1A', 'EC', 'EV'].includes(coachClass) ? 60 : ['2A', '3A', 'CC'].includes(coachClass) ? 40 : 20;
  const superfastCharge = 45;

  res.json({
    trainNumber,
    coachClass,
    quota,
    baseFare,
    dynamicSurge: calculatedSurge,
    dynamicMultiplier: Number(dynamicMultiplier.toFixed(2)),
    reservationFee,
    superfastCharge,
    gst,
    totalFare: totalCalculatedFare + reservationFee + superfastCharge + gst,
    fareTrend: dynamicMultiplier > 1.2 ? 'SURGE_HIGH' : dynamicMultiplier > 1.0 ? 'SURGE_MODERATE' : 'BASE_STANDARD',
    seatsRemainingProbability: occupancy > 0.85 ? 'HIGH_DEMAND_FAST_FILLING' : 'NORMAL_AVAILABILITY'
  });
});

// Gemini AI Rail Saathi Endpoint
app.post('/api/gemini/rail-saathi', async (req, res) => {
  const query = req.body.query || req.body.prompt || req.body.message || '';
  const context = req.body.context || {};

  if (!query || typeof query !== 'string' || !query.trim()) {
    return res.status(400).json({ 
      error: 'Query is required',
      answer: 'Please provide a question about Indian Railways, Tatkal booking, PNR status, seat layouts, or train fares.',
      response: 'Please provide a question about Indian Railways, Tatkal booking, PNR status, seat layouts, or train fares.'
    });
  }

  const ai = getGenAI();

  if (!ai || !process.env.GEMINI_API_KEY) {
    const intelligentFallback = generateRuleBasedRailAnswer(query, context);
    return res.json({
      answer: intelligentFallback,
      response: intelligentFallback,
      source: 'RailSaathi Intelligent Engine (Offline/Local Rules)',
      suggestions: getRailSuggestions(query)
    });
  }

  const cacheKey = `rail-saathi:${query.trim().toLowerCase()}:${JSON.stringify(context)}`;
  const cached = getCachedValue<Record<string, unknown>>(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  const systemInstruction = `You are "Rail Saathi" (रेलवे साथी), the official elite AI travel assistant for IRCTC Indian Railways.
You assist passengers with:
1. Tatkal & Premium Tatkal Booking: Exact timing (AC opens 10:00 AM IST, Non-AC opens 11:00 AM IST 1 day prior from train origin), IRCTC e-Wallet 1-click payment strategies, Master Passenger List pre-saving, 45-second checkout tips.
2. Seat & Berth Selection: Pros/cons of Lower Berth (LB), Middle Berth (MB), Upper Berth (UB), Side Lower (SL), Side Upper (SU) in 1A, 2A, 3A, 3E, Sleeper (SL), AC Chair Car (CC), Executive Class (EC), and Vistadome (EV) 360-degree glass dome coaches.
3. Dynamic Pricing & Flexi-Fare Formula: 10% slab increases for every 10% berths booked (up to 1.5x cap on Rajdhani/Shatabdi/Duronto), Premium Tatkal dynamic surges.
4. PNR Confirmation Chances: RAC rules (guaranteed travel + half berth, 95%+ confirmation rate), Waitlist (GNWL, RLWL, PQWL, TQWL), Chart preparation timeline (4 hours prior & final chart 30 mins prior).
5. Refund & Cancellation Charges: Slabs for confirmed AC/Sleeper tickets, TDR filing conditions, automatic online refund on chart drop for waitlisted e-tickets.
6. Onboard Amenities: Catering & pantry car menus, Vande Bharat meals, linen & bedding rules, charging sockets, emergency chain pulling rules, luggage allowances (40kg for SL, 50kg for 3A/2A, 70kg for 1A).

Tone: Courteous (start occasionally with "Namaste!"), professional, highly organized with clear markdown headers, bold highlights, and bullet points. Always end with a helpful tip or prompt suggestion.`;

  const userContents = context && Object.keys(context).length > 0
    ? `User Question: "${query}"\n\nCurrent Railway App Context:\n${JSON.stringify(context, null, 2)}`
    : `User Question: "${query}"`;

  const result = await runGeminiInteraction({
    input: userContents,
    systemInstruction,
    thinkingLevel: 'low',
  });

  if (result.text && result.model) {
    const payload = {
      answer: result.text,
      response: result.text,
      source: `Gemini (${result.model})`,
      suggestions: getRailSuggestions(query),
    };
    setCachedValue(cacheKey, payload);
    return res.json(payload);
  }

  const intelligentFallback = generateRuleBasedRailAnswer(query, context);
  return res.json({
    answer: intelligentFallback,
    response: intelligentFallback,
    source: result.quotaExceeded
      ? 'RailSaathi Knowledge Engine (Quota Reached)'
      : 'RailSaathi Knowledge Engine (Offline Mode)',
    quotaExceeded: result.quotaExceeded,
    notice: result.notice,
    suggestions: getRailSuggestions(query),
  });
});

function getRailSuggestions(query: string): string[] {
  const q = (query || '').toLowerCase();
  if (q.includes('tatkal')) {
    return [
      'How to setup IRCTC e-Wallet for fast Tatkal?',
      'Difference between Tatkal and Premium Tatkal (PT)?',
      'What is the maximum number of passengers on a Tatkal ticket?'
    ];
  }
  if (q.includes('pnr') || q.includes('rac') || q.includes('wl')) {
    return [
      'When is the final railway reservation chart prepared?',
      'Difference between GNWL and RLWL waitlist?',
      'Can I travel on a train with an RAC ticket?'
    ];
  }
  if (q.includes('fare') || q.includes('price') || q.includes('dynamic')) {
    return [
      'Which trains have Dynamic Flexi-Fare in India?',
      'How much GST is charged on AC train tickets?',
      'Are Tatkal charges refunded if train is delayed by 3+ hours?'
    ];
  }
  return [
    'Tips to get confirmed Tatkal ticket in 30 seconds',
    'Best berth selection in 3-Tier AC vs 2-Tier AC',
    'IRCTC Ticket Cancellation & Refund Rules'
  ];
}

function generateRuleBasedRailAnswer(query: string, context?: any): string {
  const q = (query || '').toLowerCase();
  
  if (q.includes('tatkal') || q.includes('fast') || q.includes('speed') || q.includes('seconds')) {
    return `### ⚡ IRCTC Tatkal & Premium Tatkal Pro Guide:

**1. Official Opening Timings (1 Day Prior from Train Origin):**
- **AC Classes (1A, 2A, 3A, 3E, CC, EC, EV):** Opens at **10:00:00 AM IST**.
- **Non-AC Classes (SL, 2S):** Opens at **11:00:00 AM IST**.

**2. Secrets to Confirm Under 45 Seconds:**
- **Pre-fill Master Passenger List:** Add all travelers in your profile under *My Profile ➔ Master List*. When the booking window opens, select passengers in 1 click instead of typing names, ages, and berth choices.
- **Payment Method:** Use **IRCTC e-Wallet** or pre-authorized **Fast UPI**. Traditional Net Banking and Credit Cards often fail due to 3D-Secure SMS delays during peak server load.
- **Captcha Practice:** Solve the captcha swiftly and do not refresh the payment page.
- **Maximum Passengers:** Max **4 passengers** per Tatkal booking PNR (compared to 6 on General).

**3. Tatkal vs Premium Tatkal (PT):**
- **Tatkal (TQ):** Fixed flat surge (e.g. ₹125 for Sleeper, ₹300-₹400 for 3A/2A).
- **Premium Tatkal (PT):** Dynamic flexi-pricing that increases continuously in real-time as seats sell out (no RAC or Waitlist allowed).`;
  }

  if (q.includes('pnr') || q.includes('confirm') || q.includes('rac') || q.includes('wl') || q.includes('chart')) {
    return `### 🎫 IRCTC PNR Confirmation & Charting Intelligence:

**1. RAC (Reservation Against Cancellation):**
- **Boarding Rights:** An RAC ticket guarantees **100% legal right to board the train**.
- **Berth Allocation:** You share a Side Lower (SL) berth with another RAC co-passenger during daytime/night.
- **Confirmation Rate:** Over **95% of RAC tickets convert to Full Confirmed (CNF)** berths during chart preparation as cancellations and VIP quotas get released!

**2. Waiting List Types & Priority:**
1. **GNWL (General Waiting List):** Highest probability of confirmation; mapped to origin-to-destination stations.
2. **RLWL (Remote Location Waiting List):** Intermediate stations with separate quota; moderate confirmation chance.
3. **PQWL (Pooled Quota Waiting List):** Shared by multiple intermediate stations; lowest confirmation probability.
4. **TQWL (Tatkal Waiting List):** Direct Tatkal waitlist; only confirms if someone cancels their Tatkal ticket.

**3. Chart Preparation Schedule:**
- **First Chart:** Finalized **4 hours before train departure** from source station.
- **Second & Final Chart:** Released **30 minutes before departure** showing any last-minute berths allocated via Current Booking counters.`;
  }

  if (q.includes('refund') || q.includes('cancel') || q.includes('tdr')) {
    return `### 💰 IRCTC Ticket Cancellation & Refund Schedule:

**1. Confirmed Ticket Cancellation (Flat Slabs):**
- **AC First Class / Executive:** ₹240 + GST deduction (if cancelled >48 hrs before departure).
- **AC 2 Tier:** ₹200 + GST deduction.
- **AC 3 Tier / 3E / Chair Car:** ₹180 + GST deduction.
- **Sleeper Class (SL):** ₹120 flat deduction.
- **Second Class (2S):** ₹60 flat deduction.

**2. Time-Based Deductions:**
- **48 to 12 Hours before departure:** 25% of fare subject to minimum flat charges.
- **12 to 4 Hours before departure (before chart prep):** 50% of fare subject to minimum flat charges.
- **After Chart Preparation:** No refund on confirmed tickets unless TDR is filed for train delay/cancellation.

**3. Waitlisted & RAC Tickets:**
- Flat **₹60 + GST clerkage fee** per passenger.
- E-tickets that remain fully waitlisted after charting are **automatically cancelled with 100% refund credited to your bank account within 3–5 working days**.`;
  }

  if (q.includes('seat') || q.includes('berth') || q.includes('layout') || q.includes('coach') || q.includes('window') || q.includes('lower') || q.includes('upper')) {
    return `### 💺 Coach Layout & Berth Selection Strategy:

**1. 3-Tier AC (3A) & Sleeper (SL): 8 Berths per Compartment**
- **1, 4 (LB):** Lower Berth — Best for elderly, easy luggage access, wide window view.
- **2, 5 (MB):** Middle Berth — Foldable during daytime (between 10 PM and 6 AM).
- **3, 6 (UB):** Upper Berth — Maximum privacy and undisturbed sleep anytime!
- **7 (SL):** Side Lower — Single window seat for daytime, converts to bed at night.
- **8 (SU):** Side Upper — Compact single upper berth with good storage shelf.

**2. 2-Tier AC (2A): 6 Berths per Bay**
- Curtained bays, more spacious legroom, only Lower (LB) and Upper (UB), plus Side Lower & Side Upper.

**3. Vande Bharat & AC Chair Car (CC / EC):**
- 3x2 seating in CC, 2x2 luxury rotating seats in Executive Class (EC).
- Window seats (WS) have dedicated charging sockets and fold-out snack tables.

**4. Vistadome (EV):**
- 180-degree rotatable ergonomic plush chairs, panoramic glass ceilings, observation lounge at the coach rear!`;
  }

  if (q.includes('dynamic') || q.includes('flexi') || q.includes('fare') || q.includes('surge')) {
    return `### 📈 Indian Railways Dynamic Pricing (Flexi-Fare System):

**1. How Flexi-Fare Works on Rajdhani, Shatabdi & Duronto:**
- **First 10% of seats:** Sold at normal base fare.
- **Every subsequent 10% slab:** Base fare increases by **10%** (i.e. 1.1x, 1.2x, 1.3x, 1.4x).
- **Maximum Cap:** Capped at **1.5x (50% surge)** for 2A, 3A, CC, and Sleeper.
- 1A (AC First) and Executive Class (EC) are exempt from flexi-fare in most trains.

**2. Premium Tatkal Dynamic Pricing:**
- Premium Tatkal has no fixed upper limit; prices surge upwards dynamically based on instantaneous demand velocity and remaining availability.

**3. Additional Components in Train Fare:**
- Reservation Charge + Superfast Surcharge (₹45) + 5% GST (on AC classes) + Optional Catering.`;
  }

  if (q.includes('food') || q.includes('pantry') || q.includes('meal') || q.includes('menu') || q.includes('catering')) {
    return `### 🍱 Catering, Pantry Car & E-Catering Guidelines:

**1. Premium Trains (Vande Bharat, Rajdhani, Shatabdi, Tejas):**
- You can choose **Catering Opt-in or Opt-out** during ticket booking.
- Includes Welcome drink, morning tea, hot breakfast (Veg Cutlet/Omelette/Upma), lunch/dinner with Paneer/Chicken curry, Dal, Rice, Paratha, and sweet/ice cream.

**2. IRCTC E-Catering (Food on Track):**
- Order from branded restaurants (Domino's, Haldiram's, Subway, Behrouz Biryani, KFC) delivered directly to your train coach and seat at major junction stops!
- Enter your **10-digit PNR** on the IRCTC Food on Track app or dial **1323**.`;
  }

  if (q.includes('luggage') || q.includes('weight') || q.includes('bag')) {
    return `### 🧳 Indian Railways Free Luggage Allowance:

- **AC First Class (1A):** 70 kg per passenger (Marginal allowance up to 15 kg extra).
- **AC 2-Tier (2A):** 50 kg per passenger (Marginal allowance up to 10 kg extra).
- **AC 3-Tier / 3E / Chair Car (3A/CC):** 40 kg per passenger.
- **Sleeper Class (SL):** 40 kg per passenger.
- **Second Class (2S):** 35 kg per passenger.
- Maximum dimensions for trunks/suitcases: 100 cm x 60 cm x 25 cm to fit conveniently under the lower berth.`;
  }

  return `### 🚆 Rail Saathi Indian Railways Assistant:

Namaste! I am here to help you with complete IRCTC information:
- **Tatkal Booking Strategies:** Timing rules (AC 10 AM, Non-AC 11 AM) & fast checkout.
- **Coach & Berth Selection:** Layouts for 1A, 2A, 3A, 3E, Sleeper, CC, EC, and Vistadome.
- **PNR & RAC Upgrades:** Confirmation probability & charting rules.
- **Dynamic Pricing:** Real-time flexi-fare calculation.
- **Catering & Meals:** E-catering food delivery to seat.

Feel free to ask any railway question or pick one of the suggested prompts below!`;
}

// 1. AI Journey Planner Endpoint
app.post('/api/gemini/journey-planner', async (req, res) => {
  const {
    prompt = '',
    fromStation = { code: 'NDLS', name: 'New Delhi' },
    toStation = { code: 'BSB', name: 'Varanasi Junction' },
    journeyDate = '2026-08-26',
    quota = 'GN',
    travelStyle = 'FASTEST',
    availableTrains = []
  } = req.body;

  const fallbackPlan = buildFallbackJourneyPlan(prompt, fromStation, toStation, quota, travelStyle, availableTrains);
  const ai = getGenAI();

  if (!ai || !process.env.GEMINI_API_KEY) {
    return res.json(fallbackPlan);
  }

  const trainSummaries = Array.isArray(availableTrains)
    ? availableTrains.slice(0, 6).map((t: any) => ({
        trainNumber: t.trainNumber,
        trainName: t.trainName,
        departureTime: t.departureTime,
        arrivalTime: t.arrivalTime,
        duration: t.duration,
        classes: (t.classes || []).map((c: any) => ({
          coachClass: c.coachClass,
          currentFare: c.currentFare,
          status: c.status,
          seatsCount: c.seatsCount,
        })),
      }))
    : [];

  const cacheKey = `journey:${fromStation.code}:${toStation.code}:${journeyDate}:${quota}:${travelStyle}:${prompt.trim().toLowerCase()}:${trainSummaries.map((t) => t.trainNumber).join(',')}`;
  const cached = getCachedValue<Record<string, unknown>>(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  const recommendationItemSchema = {
    type: 'object',
    properties: {
      trainNumber: { type: 'string' },
      trainName: { type: 'string' },
      fromStationCode: { type: 'string' },
      toStationCode: { type: 'string' },
      recommendedClass: { type: 'string' },
      recommendedQuota: { type: 'string' },
      recommendedBerth: { type: 'string' },
      estimatedFareInr: { type: 'integer' },
      confirmationChancePercent: { type: 'integer' },
      travelTimeSummary: { type: 'string' },
      aiReasoning: { type: 'string' },
      proBookingTip: { type: 'string' },
    },
    required: [
      'trainNumber',
      'trainName',
      'fromStationCode',
      'toStationCode',
      'recommendedClass',
      'recommendedQuota',
      'recommendedBerth',
      'estimatedFareInr',
      'confirmationChancePercent',
      'travelTimeSummary',
      'aiReasoning',
      'proBookingTip',
    ],
  };

  const result = await runGeminiInteraction({
    input: `Passenger Trip Intent: "${prompt || `Best ${travelStyle} journey from ${fromStation.name} (${fromStation.code}) to ${toStation.name} (${toStation.code}) on ${journeyDate}`}"
Current Route: ${fromStation.code} (${fromStation.name}) to ${toStation.code} (${toStation.name})
Date: ${journeyDate}, Quota: ${quota}, Optimization Priority: ${travelStyle}
Available Trains on Route: ${JSON.stringify(trainSummaries)}
Select the best train from the available trains list if provided (matching exact trainNumber and trainName), or detect the intended Indian Railways station codes if the user named specific cities in their prompt.`,
    systemInstruction:
      'You are the IRCTC AI Journey Planner. Return a structured JSON journey plan matching the exact schema. Always pick valid CoachClass (1A, 2A, 3A, 3E, CC, EC, SL, 2S, EV), QuotaType (GN, TQ, PT, LD, SS), and BerthPreference (LB, MB, UB, SL, SU, WS, AS).',
    thinkingLevel: 'low',
    jsonSchema: {
      type: 'object',
      properties: {
        detectedOriginCode: { type: 'string' },
        detectedDestinationCode: { type: 'string' },
        recommendedQuota: { type: 'string' },
        strategyHeadline: { type: 'string' },
        topRecommendation: recommendationItemSchema,
        alternativeOptions: {
          type: 'array',
          items: recommendationItemSchema,
        },
      },
      required: [
        'detectedOriginCode',
        'detectedDestinationCode',
        'recommendedQuota',
        'strategyHeadline',
        'topRecommendation',
        'alternativeOptions',
      ],
    },
  });

  if (result.text && result.model) {
    try {
      const parsed = JSON.parse(result.text);
      const payload = {
        ...parsed,
        source: `Gemini (${result.model}) Journey Engine`,
      };
      setCachedValue(cacheKey, payload);
      return res.json(payload);
    } catch {
      console.warn(`[Gemini] Journey Planner JSON parse failed for ${result.model}; using route optimizer.`);
    }
  }

  return res.json({
    ...fallbackPlan,
    quotaExceeded: result.quotaExceeded,
    notice: result.notice,
  });
});

// 2. Personalised Travel Recommendations Endpoint
app.post('/api/gemini/recommendations', async (req, res) => {
  const {
    fromStation = { code: 'NDLS', name: 'New Delhi' },
    toStation = { code: 'BSB', name: 'Varanasi Junction' },
    availableTrains = [],
    userPreferences = {},
    savedPassengersCount = 2,
    pastTripsCount = 1
  } = req.body;

  const fallbackRecs = buildFallbackRecommendations(
    fromStation,
    toStation,
    availableTrains,
    userPreferences,
    savedPassengersCount,
    pastTripsCount
  );

  const ai = getGenAI();
  if (!ai || !process.env.GEMINI_API_KEY) {
    return res.json({ recommendations: fallbackRecs, source: 'RailConnect Personalization Engine' });
  }

  const trainListCompact = Array.isArray(availableTrains)
    ? availableTrains.slice(0, 5).map((t: any) => ({
        trainNumber: t.trainNumber,
        trainName: t.trainName,
        type: t.type,
        duration: t.duration,
        onTimeRating: t.onTimeRating,
        classes: (t.classes || []).map((c: any) => ({
          coachClass: c.coachClass,
          currentFare: c.currentFare,
          status: c.status,
          seatsCount: c.seatsCount,
        })),
      }))
    : [];

  const cacheKey = `recs:${fromStation.code}:${toStation.code}:${userPreferences?.preferredClass || ''}:${userPreferences?.preferredBerth || ''}:${userPreferences?.travelStyle || ''}:${userPreferences?.dietaryPreference || ''}:${savedPassengersCount}:${pastTripsCount}:${trainListCompact.map((t) => t.trainNumber).join(',')}`;
  const cached = getCachedValue<Record<string, unknown>>(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  const result = await runGeminiInteraction({
    input: `Generate 2 personalized Indian Railways train & seat recommendations for route ${fromStation.code} to ${toStation.code}.
User Preferences: ${JSON.stringify(userPreferences)}
Master Passengers Saved: ${savedPassengersCount}, Past Offline Trips: ${pastTripsCount}
Available Trains on Route: ${JSON.stringify(trainListCompact)}
Always use the exact trainNumber, trainName, and valid coachClass from the Available Trains list.`,
    systemInstruction:
      'You are the IRCTC Personalised Recommendation Engine. Rank the top 2 trains and coach classes tailored to the passenger profile.',
    thinkingLevel: 'minimal',
    jsonSchema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          trainNumber: { type: 'string' },
          trainName: { type: 'string' },
          recommendedClass: { type: 'string' },
          recommendedBerth: { type: 'string' },
          estimatedFare: { type: 'integer' },
          matchScorePercent: { type: 'integer' },
          headlineReason: { type: 'string' },
          personalizationFactors: {
            type: 'array',
            items: { type: 'string' },
          },
          berthComfortNote: { type: 'string' },
        },
        required: [
          'trainNumber',
          'trainName',
          'recommendedClass',
          'recommendedBerth',
          'estimatedFare',
          'matchScorePercent',
          'headlineReason',
          'personalizationFactors',
          'berthComfortNote',
        ],
      },
    },
  });

  if (result.text && result.model) {
    try {
      const parsed = JSON.parse(result.text);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const payload = {
          recommendations: parsed,
          source: `Gemini (${result.model}) Personalization AI`,
        };
        setCachedValue(cacheKey, payload);
        return res.json(payload);
      }
    } catch {
      console.warn(`[Gemini] Recommendations JSON parse failed for ${result.model}; using route matcher.`);
    }
  }

  return res.json({
    recommendations: fallbackRecs,
    source: result.quotaExceeded
      ? 'RailConnect Route Matcher (Quota Reached)'
      : 'RailConnect Personalization Engine',
    quotaExceeded: result.quotaExceeded,
    notice: result.notice,
  });
});

// 3. AI-Based Travel Itinerary Generator Endpoint
app.post('/api/gemini/itinerary', async (req, res) => {
  const {
    fromStation = { code: 'NDLS', name: 'New Delhi', city: 'New Delhi' },
    toStation = { code: 'BSB', name: 'Varanasi Junction', city: 'Varanasi' },
    train = { trainNumber: '22436', trainName: 'Vande Bharat Express', departureTime: '06:00 AM', arrivalTime: '02:00 PM' },
    daysCount = 3,
    travelTheme = 'HERITAGE',
    dietaryPreference = 'VEG'
  } = req.body;

  const safeDaysCount = Math.min(7, Math.max(1, Number(daysCount) || 3));
  const fallbackItinerary = buildFallbackItinerary(fromStation, toStation, train, safeDaysCount, travelTheme, dietaryPreference);

  const ai = getGenAI();
  if (!ai || !process.env.GEMINI_API_KEY) {
    return res.json(fallbackItinerary);
  }

  const cacheKey = `itinerary:${fromStation.code}:${toStation.code}:${train.trainNumber}:${safeDaysCount}:${travelTheme}:${dietaryPreference}`;
  const cached = getCachedValue<Record<string, unknown>>(cacheKey);
  if (cached) {
    return res.json({
      ...cached,
      id: `itin_${Date.now()}`,
      createdAt: new Date().toISOString(),
    });
  }

  const result = await runGeminiInteraction({
    input: `Generate a ${safeDaysCount}-day Indian Railways travel itinerary from ${fromStation.name} (${fromStation.code}) to ${toStation.city || toStation.name} (${toStation.code}) aboard Train #${train.trainNumber} ${train.trainName} (Departs ${train.departureTime}, Arrives ${train.arrivalTime}).
Theme: ${travelTheme}, Dietary Preference: ${dietaryPreference}.
Include station cloakroom/retiring room tips, local transit from ${toStation.code} railway station, and day-by-day plans.`,
    systemInstruction:
      'You are the IRCTC Tourism & Rail Itinerary Architect. Output structured JSON containing day-by-day plans and a complete markdown summary.',
    thinkingLevel: 'low',
    jsonSchema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        itineraryMarkdown: { type: 'string' },
        estimatedLocalBudgetInr: { type: 'integer' },
        packingAndStationTips: {
          type: 'array',
          items: { type: 'string' },
        },
        days: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              dayNumber: { type: 'integer' },
              dayTitle: { type: 'string' },
              morningPlan: { type: 'string' },
              afternoonPlan: { type: 'string' },
              eveningPlan: { type: 'string' },
              railwayTransitTip: { type: 'string' },
              localFoodHighlight: { type: 'string' },
            },
            required: [
              'dayNumber',
              'dayTitle',
              'morningPlan',
              'afternoonPlan',
              'eveningPlan',
              'railwayTransitTip',
              'localFoodHighlight',
            ],
          },
        },
      },
      required: ['title', 'itineraryMarkdown', 'estimatedLocalBudgetInr', 'packingAndStationTips', 'days'],
    },
  });

  if (result.text && result.model) {
    try {
      const parsed = JSON.parse(result.text);
      const basePayload = {
        fromStationCode: fromStation.code,
        toStationCode: toStation.code,
        trainNumber: train.trainNumber,
        trainName: train.trainName,
        daysCount: safeDaysCount,
        travelTheme,
        ...parsed,
      };
      setCachedValue(cacheKey, basePayload);
      return res.json({
        id: `itin_${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...basePayload,
      });
    } catch {
      console.warn(`[Gemini] Itinerary JSON parse failed for ${result.model}; using template builder.`);
    }
  }

  return res.json({
    ...fallbackItinerary,
    quotaExceeded: result.quotaExceeded,
    notice: result.notice,
  });
});

// 4. Railway Travel FAQ Assistant Endpoint
app.post('/api/gemini/faq-assistant', async (req, res) => {
  const { question = '', category = 'TATKAL', routeContext = 'NDLS-BSB' } = req.body;
  if (!question.trim()) {
    return res.status(400).json({ error: 'Question is required' });
  }

  const ai = getGenAI();
  const cacheKey = `faq:${category}:${routeContext}:${question.trim().toLowerCase()}`;
  const cached = getCachedValue<Record<string, unknown>>(cacheKey);
  if (cached) {
    return res.json({
      ...cached,
      id: `faq_${Date.now()}`,
    });
  }

  let quotaExceeded = false;
  let notice: string | undefined;

  if (ai && process.env.GEMINI_API_KEY) {
    const result = await runGeminiInteraction({
      input: `Railway FAQ Question (${category}, Route ${routeContext}): "${question}"`,
      systemInstruction:
        'You are the IRCTC Official Rules & FAQ Assistant. Provide a concise, accurate answer with official Indian Railways Commercial Manual rules and a practical pro tip.',
      thinkingLevel: 'minimal',
      jsonSchema: {
        type: 'object',
        properties: {
          shortAnswer: { type: 'string' },
          officialRuleReference: { type: 'string' },
          proTip: { type: 'string' },
        },
        required: ['shortAnswer', 'officialRuleReference', 'proTip'],
      },
    });

    quotaExceeded = result.quotaExceeded;
    notice = result.notice;

    if (result.text && result.model) {
      try {
        const parsed = JSON.parse(result.text);
        const basePayload = {
          category,
          question,
          ...parsed,
          source: `Gemini (${result.model}) IRCTC FAQ`,
        };
        setCachedValue(cacheKey, basePayload);
        return res.json({
          id: `faq_${Date.now()}`,
          ...basePayload,
        });
      } catch {
        console.warn(`[Gemini] FAQ JSON parse failed for ${result.model}; using verified rulebook.`);
      }
    }
  }

  return res.json({
    id: `faq_${Date.now()}`,
    category,
    question,
    shortAnswer: generateRuleBasedRailAnswer(question, { routeContext }).replace(/###/g, '').trim(),
    officialRuleReference: 'Indian Railways Commercial Manual & IRCTC NextGen e-Ticketing Policy',
    proTip: 'Pre-save passengers in your Master List and enable IRCTC e-Wallet for 1-click checkout during peak booking hours.',
    source: quotaExceeded ? 'IRCTC Verified Rulebook (Quota Reached)' : 'IRCTC Verified Rulebook',
    quotaExceeded,
    notice,
  });
});

function buildFallbackJourneyPlan(
  prompt: string,
  fromStation: any,
  toStation: any,
  quota: string,
  travelStyle: string,
  availableTrains: any[]
) {
  const p = (prompt || '').toLowerCase();
  let detectedOriginCode = fromStation?.code || 'NDLS';
  let detectedDestinationCode = toStation?.code || 'BSB';

  if (p.includes('mumbai') && p.includes('goa')) {
    detectedOriginCode = 'CSMT';
    detectedDestinationCode = 'MAO';
  } else if (p.includes('delhi') && p.includes('mumbai')) {
    detectedOriginCode = 'NDLS';
    detectedDestinationCode = 'MMCT';
  } else if (p.includes('bengaluru') && p.includes('chennai')) {
    detectedOriginCode = 'SBC';
    detectedDestinationCode = 'MAS';
  } else if (p.includes('delhi') && p.includes('varanasi')) {
    detectedOriginCode = 'NDLS';
    detectedDestinationCode = 'BSB';
  }

  const firstTrain = availableTrains?.[0] || {
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    duration: '8h 00m',
    departureTime: '06:00 AM',
    arrivalTime: '02:00 PM',
    classes: [{ coachClass: 'CC', currentFare: 1750 }, { coachClass: 'EC', currentFare: 3300 }]
  };
  const secondTrain = availableTrains?.[1] || {
    trainNumber: '12560',
    trainName: 'Shiv Ganga Express',
    duration: '10h 30m',
    departureTime: '08:05 PM',
    arrivalTime: '06:35 AM',
    classes: [{ coachClass: '2A', currentFare: 1680 }, { coachClass: '3A', currentFare: 1190 }]
  };

  const recClass = travelStyle === 'BUDGET' ? 'SL' : travelStyle === 'COMFORT_SENIOR' ? '2A' : (firstTrain.classes?.[0]?.coachClass || 'CC');
  const recBerth = ['CC', 'EC', 'EV', '2S'].includes(recClass) ? 'WS' : 'LB';
  const recQuota = travelStyle === 'TATKAL_PRO' ? 'TQ' : travelStyle === 'COMFORT_SENIOR' ? 'SS' : (quota || 'GN');

  return {
    detectedOriginCode,
    detectedDestinationCode,
    recommendedQuota: recQuota,
    strategyHeadline: `Optimal ${travelStyle.replace('_', ' ')} Rail Strategy for ${detectedOriginCode} ➔ ${detectedDestinationCode}`,
    topRecommendation: {
      trainNumber: firstTrain.trainNumber,
      trainName: firstTrain.trainName,
      fromStationCode: detectedOriginCode,
      toStationCode: detectedDestinationCode,
      recommendedClass: recClass,
      recommendedQuota: recQuota,
      recommendedBerth: recBerth,
      estimatedFareInr: firstTrain.classes?.[0]?.currentFare || 1750,
      confirmationChancePercent: 98,
      travelTimeSummary: `${firstTrain.duration || '8h 00m'} (${firstTrain.departureTime || '06:00 AM'} ➔ ${firstTrain.arrivalTime || '02:00 PM'})`,
      aiReasoning: `Highest punctuality rating and direct connectivity with guaranteed ${recBerth === 'WS' ? 'panoramic window seating' : 'easy-access lower berth comfort'}.`,
      proBookingTip: recQuota === 'TQ'
        ? 'Login at 09:57 AM IST with Master Passenger List pre-selected and pay via IRCTC e-Wallet.'
        : 'Select Coach C2 or B2 middle bays (seats 17–40) for minimal wheel vibration near bogie suspension.'
    },
    alternativeOptions: [
      {
        trainNumber: secondTrain.trainNumber,
        trainName: secondTrain.trainName,
        fromStationCode: detectedOriginCode,
        toStationCode: detectedDestinationCode,
        recommendedClass: secondTrain.classes?.[0]?.coachClass || '3A',
        recommendedQuota: recQuota,
        recommendedBerth: 'LB',
        estimatedFareInr: secondTrain.classes?.[0]?.currentFare || 1250,
        confirmationChancePercent: 92,
        travelTimeSummary: `${secondTrain.duration || '10h 30m'} (${secondTrain.departureTime || '08:05 PM'} ➔ ${secondTrain.arrivalTime || '06:35 AM'})`,
        aiReasoning: 'Overnight sleeper schedule that saves daytime hotel hours with generous GNWL quota allocation.',
        proBookingTip: 'Opt for Auto-Upgradation during passenger checkout for free 3A-to-2A upgrade when berths remain vacant.'
      }
    ],
    source: 'IRCTC AI Route Optimizer'
  };
}

function buildFallbackRecommendations(
  fromStation: any,
  toStation: any,
  availableTrains: any[],
  userPreferences: any,
  savedPassengersCount: number,
  pastTripsCount: number
) {
  const t1 = availableTrains?.[0] || {
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    classes: [{ coachClass: 'CC', currentFare: 1750 }]
  };
  const t2 = availableTrains?.[1] || availableTrains?.[0] || {
    trainNumber: '12560',
    trainName: 'Shiv Ganga Superfast',
    classes: [{ coachClass: '3A', currentFare: 1240 }]
  };

  const prefClass1 = t1.classes?.find((c: any) => c.coachClass === userPreferences?.preferredClass)?.coachClass
    || t1.classes?.[0]?.coachClass
    || 'CC';
  const fare1 = t1.classes?.find((c: any) => c.coachClass === prefClass1)?.currentFare || 1750;
  const berth1 = ['CC', 'EC', 'EV', '2S'].includes(prefClass1) ? 'WS' : (userPreferences?.preferredBerth || 'LB');

  const prefClass2 = t2.classes?.[0]?.coachClass || '3A';
  const fare2 = t2.classes?.[0]?.currentFare || 1240;

  return [
    {
      trainNumber: t1.trainNumber,
      trainName: t1.trainName,
      recommendedClass: prefClass1,
      recommendedBerth: berth1,
      estimatedFare: fare1,
      matchScorePercent: 98,
      headlineReason: `Top Match for your ${userPreferences?.travelStyle || 'FASTEST'} preference on ${fromStation.code} ➔ ${toStation.code}`,
      personalizationFactors: [
        `Matches your ${prefClass1} class & ${berth1} berth profile`,
        `Optimized for ${savedPassengersCount} saved master passenger(s)`,
        `Based on ${pastTripsCount} saved trip(s) & ${userPreferences?.dietaryPreference || 'VEG'} onboard catering`
      ],
      berthComfortNote: berth1 === 'WS'
        ? 'Seats 23 & 28 in Coach C1 offer unobstructed full-window alignment and dual charging sockets.'
        : 'Bays 9–24 in the center of the coach minimize corridor foot traffic and washroom noise.'
    },
    {
      trainNumber: t2.trainNumber,
      trainName: t2.trainName,
      recommendedClass: prefClass2,
      recommendedBerth: 'LB',
      estimatedFare: fare2,
      matchScorePercent: 91,
      headlineReason: `Best Value Comfort Alternative with High GNWL Confirmation`,
      personalizationFactors: [
        'Zero dynamic surge slab currently active',
        'Ideal Lower Berth availability for family/senior comfort',
        'E-Catering partner junctions along route'
      ],
      berthComfortNote: 'Lower Berth (LB) in middle bays provides easy luggage storage underneath and effortless boarding.'
    }
  ];
}

function buildFallbackItinerary(
  fromStation: any,
  toStation: any,
  train: any,
  daysCount: number,
  travelTheme: string,
  dietaryPreference: string
) {
  const destCity = toStation?.city || toStation?.name || 'Destination';
  const days = [];
  for (let d = 1; d <= daysCount; d++) {
    if (d === 1) {
      days.push({
        dayNumber: 1,
        dayTitle: `Day 1: Board #${train.trainNumber} ${train.trainName} & Arrival in ${destCity}`,
        morningPlan: `Arrive at ${fromStation.name} (${fromStation.code}) 30 mins prior to ${train.departureTime}. Board ${train.trainName} and enjoy onboard ${dietaryPreference} breakfast.`,
        afternoonPlan: `Arrive at ${toStation.name} (${toStation.code}) around ${train.arrivalTime}. Use the IRCTC Executive Lounge / Retiring Room or check into your hotel near the junction.`,
        eveningPlan: `Explore the signature ${travelTheme.toLowerCase()} promenade, evening cultural walk, and landmark viewpoints of ${destCity}.`,
        railwayTransitTip: `Verify coach position on the digital platform indicators at ${fromStation.code} and keep your offline QR boarding pass handy.`,
        localFoodHighlight: `Pre-book ${dietaryPreference} regional thali via IRCTC e-Catering (Food on Track) or savor authentic local specialties in ${destCity}.`
      });
    } else if (d === daysCount && daysCount > 1) {
      days.push({
        dayNumber: d,
        dayTitle: `Day ${d}: Local Souvenirs, Cloakroom Pickup & Return Rail Journey`,
        morningPlan: `Morning heritage tour and local craft bazaar visit in ${destCity}.`,
        afternoonPlan: `Store luggage safely at the ${toStation.code} IRCTC Cloakroom (requires valid PNR) for last-minute sightseeing around the station.`,
        eveningPlan: `Board your return express from ${toStation.name} (${toStation.code}) back to ${fromStation.name} (${fromStation.code}).`,
        railwayTransitTip: `Reach ${toStation.code} station 45 minutes early to collect cloakroom baggage and check final chart platform allocation.`,
        localFoodHighlight: `Pack travel-friendly ${dietaryPreference} snacks and regional sweets from certified station stalls.`
      });
    } else {
      days.push({
        dayNumber: d,
        dayTitle: `Day ${d}: Full-Day ${travelTheme} Exploration in ${destCity}`,
        morningPlan: `Early morning guided visit to the top historic and spiritual landmarks of ${destCity} before peak crowds.`,
        afternoonPlan: `Midday museum, riverfront, or architectural circuit with curated ${dietaryPreference} lunch stop.`,
        eveningPlan: `Sunset cultural show and leisurely dinner near the main heritage quarter.`,
        railwayTransitTip: `Use prepaid auto/cab booths managed by Railway Police outside ${toStation.code} Gate 1 for regulated fares.`,
        localFoodHighlight: `Signature ${destCity} ${dietaryPreference} street delicacies and traditional desserts.`
      });
    }
  }

  const markdownLines = [
    `### ${daysCount}-Day ${travelTheme} Rail Itinerary: ${fromStation.code} ➔ ${toStation.code}`,
    `**Primary Train:** #${train.trainNumber} ${train.trainName} (${train.departureTime} - ${train.arrivalTime})`,
    '',
    ...days.map(
      (day) =>
        `#### ${day.dayTitle}\n- **Morning:** ${day.morningPlan}\n- **Afternoon:** ${day.afternoonPlan}\n- **Evening:** ${day.eveningPlan}\n- **Rail Tip:** ${day.railwayTransitTip}\n- **Dining (${dietaryPreference}):** ${day.localFoodHighlight}`
    )
  ];

  return {
    id: `itin_${Date.now()}`,
    title: `${daysCount}-Day ${destCity} ${travelTheme} Rail Tour (${train.trainName})`,
    fromStationCode: fromStation.code,
    toStationCode: toStation.code,
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    daysCount,
    travelTheme,
    itineraryMarkdown: markdownLines.join('\n\n'),
    days,
    packingAndStationTips: [
      `Carry original Government Photo ID (Aadhaar / DigiLocker) matching your PNR passenger manifest.`,
      `IRCTC Cloakroom & Executive Lounge at ${toStation.code} can be booked online using your 10-digit PNR.`,
      `Download your Offline Boarding Pass in the IRCTC Wallet tab for zero-network verification.`
    ],
    estimatedLocalBudgetInr: daysCount * 2400,
    createdAt: new Date().toISOString()
  };
}

// Seat Alerts Management
app.post('/api/alerts/create', (req, res) => {
  const { trainNumber, trainName, coachClass, targetStatus } = req.body;
  const newAlert = {
    id: `ALERT_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    trainNumber,
    trainName,
    coachClass,
    targetStatus: targetStatus || 'AVAILABLE',
    createdAt: new Date().toISOString(),
    triggered: false
  };
  activeSeatAlerts.push(newAlert);
  res.json({ success: true, alert: newAlert, message: `Dynamic Seat Alert created for ${trainName} (${coachClass})` });
});

app.get('/api/alerts', (req, res) => {
  res.json({ alerts: activeSeatAlerts });
});

// Vite middleware / production serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IRCTC RailConnect SuperApp backend running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
