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
    // Intelligent contextual fallback when API key is not present in local test
    const intelligentFallback = generateRuleBasedRailAnswer(query, context);
    return res.json({
      answer: intelligentFallback,
      response: intelligentFallback,
      source: 'RailSaathi Intelligent Engine (Offline/Local Rules)',
      suggestions: getRailSuggestions(query)
    });
  }

  try {
    const systemInstruction = `You are "Rail Saathi" (रेलवे साथी), the official elite AI travel assistant for IRCTC Indian Railways.
You assist passengers with:
1. Tatkal & Premium Tatkal Booking: Exact timing (AC opens 10:00 AM IST, Non-AC opens 11:00 AM IST 1 day prior from train origin), IRCTC e-Wallet 1-click payment strategies, Master Passenger List pre-saving, 45-second checkout tips.
2. Seat & Berth Selection: Pros/cons of Lower Berth (LB), Middle Berth (MB), Upper Berth (UB), Side Lower (SL), Side Upper (SU) in 1A, 2A, 3A, 3E, Sleeper (SL), AC Chair Car (CC), Executive Class (EC), and Vistadome (EV) 360-degree glass dome coaches.
3. Dynamic Pricing & Flexi-Fare Formula: 10% slab increases for every 10% berths booked (up to 1.5x cap on Rajdhani/Shatabdi/Duronto), Premium Tatkal dynamic surges.
4. PNR Confirmation Chances: RAC rules (guaranteed travel + half berth, 95%+ confirmation rate), Waitlist (GNWL, RLWL, PQWL, TQWL), Chart preparation timeline (4 hours prior & final chart 30 mins prior).
5. Refund & Cancellation Charges: Slabs for confirmed AC/Sleeper tickets, TDR filing conditions, automatic online refund on chart drop for waitlisted e-tickets.
6. Onboard Amenities: Catering & pantry car menus, Vande Bharat meals, linen & bedding rules, charging sockets, emergency chain pulling rules, luggage allowances (40kg for SL, 50kg for 3A/2A, 70kg for 1A).

Tone: Courteous (start occasionally with "Namaste! 🙏"), professional, highly organized with clear markdown headers, bold highlights, and bullet points. Always end with a helpful tip or prompt suggestion.`;

    const userContents = context && Object.keys(context).length > 0
      ? `User Question: "${query}"\n\nCurrent Railway App Context:\n${JSON.stringify(context, null, 2)}`
      : `User Question: "${query}"`;

    // Try models in order of stability to gracefully handle 503 high demand spikes
    const candidateModels = ['gemini-2.5-flash', 'gemini-3.7-flash', 'gemini-2.0-flash'];
    let aiResponseText: string | null = null;
    let successfulModel: string | null = null;

    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: userContents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          }
        });

        if (response.text) {
          aiResponseText = response.text;
          successfulModel = modelName;
          break;
        }
      } catch (modelErr: any) {
        console.warn(`Model ${modelName} unavailable (${modelErr.message || 'error'}), attempting next fallback...`);
      }
    }

    if (aiResponseText && successfulModel) {
      return res.json({ 
        answer: aiResponseText, 
        response: aiResponseText, 
        source: `Gemini (${successfulModel})`,
        suggestions: getRailSuggestions(query)
      });
    }

    // If all models hit rate limits or 503 errors, use our domain-specific intelligent knowledge engine
    const intelligentFallback = generateRuleBasedRailAnswer(query, context);
    return res.json({
      answer: intelligentFallback,
      response: intelligentFallback,
      source: 'RailSaathi Knowledge Engine (Offline Mode)',
      suggestions: getRailSuggestions(query)
    });
  } catch (error: any) {
    console.error('Gemini Rail Saathi error:', error);
    const intelligentFallback = generateRuleBasedRailAnswer(query, context);
    return res.json({
      answer: intelligentFallback,
      response: intelligentFallback,
      source: 'RailSaathi Knowledge Engine (Fallback Mode)',
      suggestions: getRailSuggestions(query)
    });
  }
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
