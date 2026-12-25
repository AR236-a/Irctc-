import React, { useState } from 'react';
import { AiFaqItem } from '../types';
import {
  HelpCircle,
  Search,
  Send,
  RefreshCw,
  Bot,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface RailwayFaqAssistantProps {
  routeContext: string;
  onOpenFullRailSaathi: () => void;
}

const VERIFIED_IRCTC_FAQS: AiFaqItem[] = [
  {
    id: 'faq_tatkal_1',
    category: 'TATKAL',
    question: 'What are the exact Tatkal booking timings for AC and Non-AC classes?',
    shortAnswer:
      'Tatkal booking opens 1 day prior to the date of journey (excluding date of journey) from the train originating station. AC Classes (1A, 2A, 3A, 3E, CC, EC) open at 10:00 AM IST sharp, and Non-AC Classes (SL, 2S) open at 11:00 AM IST sharp.',
    officialRuleReference: 'IRCTC Commercial Circular No. 54 — Tatkal Reservation Rules',
    proTip:
      'Pre-add passengers in your Master List before 09:55 AM and use IRCTC e-Wallet for 1-click zero-OTP payment.'
  },
  {
    id: 'faq_wl_1',
    category: 'PNR_WAITLIST',
    question: 'Can I board a train with an RAC or Waitlisted (WL) e-ticket?',
    shortAnswer:
      'Passengers with an RAC (Reservation Against Cancellation) e-ticket have 100% legal right to board and are allocated a shared Side Lower seat that converts to a full berth as cancellations occur. Fully Waitlisted (WL) e-tickets after final chart preparation are automatically cancelled and refunded; boarding with a fully waitlisted e-ticket is not permitted.',
    officialRuleReference: 'Indian Railways Passenger Reservation System (PRS) Charter',
    proTip:
      'Choose GNWL (General Waiting List) over PQWL/RLWL whenever possible, as GNWL has a 3x higher confirmation rate at chart preparation.'
  },
  {
    id: 'faq_refund_1',
    category: 'REFUND_TDR',
    question: 'What are the cancellation charges for confirmed tickets and delayed trains?',
    shortAnswer:
      'If cancelled more than 48 hours before departure, flat clerkage applies (₹240 for 1A/EC, ₹200 for 2A, ₹180 for 3A/CC, ₹120 for SL). Between 48h and 12h, 25% of fare is deducted; between 12h and 4h, 50% is deducted. If a train is delayed by more than 3 hours and you do not travel, file an online TDR before departure for a 100% full refund.',
    officialRuleReference: 'Railway Passengers (Cancellation of Ticket and Refund of Fare) Rules',
    proTip:
      'Waitlisted e-tickets that do not confirm when the chart is prepared 4 hours prior to departure receive an automatic full refund without any TDR filing.'
  },
  {
    id: 'faq_luggage_1',
    category: 'LUGGAGE_RULES',
    question: 'How much free luggage is allowed per passenger in each coach class?',
    shortAnswer:
      'Free baggage allowance per passenger is 70 kg in AC First Class (1A), 50 kg in AC 2-Tier (2A), 40 kg in AC 3-Tier (3A/3E) and Chair Car (CC), 40 kg in Sleeper (SL), and 35 kg in Second Sitting (2S).',
    officialRuleReference: 'Indian Railways Coaching Tariff — Luggage Allowance Schedule',
    proTip:
      'Standard suitcases up to 100 cm x 60 cm x 25 cm slide directly underneath Lower Berths in 2A, 3A, and Sleeper coaches.'
  },
  {
    id: 'faq_catering_1',
    category: 'CATERING_PANTRY',
    question: 'How do I order restaurant meals to my seat using my 10-digit PNR?',
    shortAnswer:
      'On Vande Bharat, Rajdhani, Shatabdi, and Duronto trains, onboard catering can be opted into during booking. For all other trains, IRCTC E-Catering (Food on Track) delivers hot meals from FSSAI-certified partner restaurants directly to your coach and seat at major halt junctions using your 10-digit PNR.',
    officialRuleReference: 'IRCTC E-Catering & Hospitality Service Guidelines',
    proTip:
      'Place E-Catering orders at least 2 hours before your train reaches the delivery junction halt.'
  },
  {
    id: 'faq_senior_1',
    category: 'SENIOR_LADIES',
    question: 'How does the Lower Berth Quota (SS) work for senior citizens and female travelers?',
    shortAnswer:
      'Indian Railways earmarks a combined Lower Berth quota of 6 to 7 lower berths per coach in Sleeper, 4 to 5 in 3A, and 3 to 4 in 2A specifically for Senior Citizens (60+ Male, 58+ Female) and female passengers aged 45 and above traveling alone or in pairs.',
    officialRuleReference: 'Ministry of Railways Senior Citizen & Ladies Quota Directive',
    proTip:
      'Select Quota "SS - Senior Citizen" in the Ticket Search bar when booking for maximum 2 senior travelers on a single PNR.'
  }
];

const CATEGORIES: Array<{ id: AiFaqItem['category'] | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'All Topics' },
  { id: 'TATKAL', label: 'Tatkal Rules' },
  { id: 'PNR_WAITLIST', label: 'PNR, RAC & WL' },
  { id: 'REFUND_TDR', label: 'Refunds & TDR' },
  { id: 'LUGGAGE_RULES', label: 'Luggage Limits' },
  { id: 'CATERING_PANTRY', label: 'Pantry & Meals' },
  { id: 'SENIOR_LADIES', label: 'Senior & Ladies Quota' }
];

export const RailwayFaqAssistant: React.FC<RailwayFaqAssistantProps> = ({
  routeContext,
  onOpenFullRailSaathi
}) => {
  const [selectedCategory, setSelectedCategory] = useState<AiFaqItem['category'] | 'ALL'>('ALL');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [customQuestion, setCustomQuestion] = useState<string>('');
  const [isAskingAi, setIsAskingAi] = useState<boolean>(false);
  const [customAiAnswer, setCustomAiAnswer] = useState<AiFaqItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>('faq_tatkal_1');

  const filteredFaqs = VERIFIED_IRCTC_FAQS.filter((item) => {
    const matchCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const q = searchFilter.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.shortAnswer.toLowerCase().includes(q) ||
      item.proTip.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const handleAskCustomFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim() || isAskingAi) return;

    setIsAskingAi(true);
    try {
      const response = await fetch('/api/gemini/faq-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: customQuestion.trim(),
          category: selectedCategory === 'ALL' ? 'TATKAL' : selectedCategory,
          routeContext
        })
      });

      if (response.ok) {
        const data: AiFaqItem = await response.json();
        setCustomAiAnswer(data);
      }
    } catch (err) {
      console.error('FAQ AI Assistant error:', err);
    } finally {
      setIsAskingAi(false);
    }
  };

  return (
    <div
      id="section-railway-faq-assistant"
      className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center shrink-0">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Railway Travel FAQ &amp; Official Rules Assistant
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Instant verified answers on Tatkal timings, RAC/Waitlist rules, TDR refunds, and luggage allowances
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenFullRailSaathi}
          className="px-3 py-1.5 text-xs font-semibold text-[#005288] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Open Full Rail Saathi Chat</span>
        </button>
      </div>

      {/* Category Filter Buttons & Instant Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#005288] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter FAQs (e.g. RAC, luggage, TDR)..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
          />
        </div>
      </div>

      {/* Ask Custom Railway Rule Question to Gemini */}
      <form onSubmit={handleAskCustomFaq} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <input
          id="input-faq-ai-question"
          type="text"
          value={customQuestion}
          onChange={(e) => setCustomQuestion(e.target.value)}
          placeholder="Have a specific railway rule question? Ask the AI FAQ Assistant..."
          className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
        />
        <button
          id="btn-ask-faq-ai"
          type="submit"
          disabled={isAskingAi || !customQuestion.trim()}
          className="px-4 py-2 bg-[#005288] hover:bg-[#003d66] text-white text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50"
        >
          {isAskingAi ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Checking Rulebook...</span>
            </>
          ) : (
            <>
              <span>Ask AI Rulebook</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>

      {/* Custom AI Answer Result */}
      {customAiAnswer && (
        <div className="p-4 bg-blue-50/60 border border-blue-200 rounded-xl space-y-2 text-xs">
          <div className="font-bold text-[#005288]">
            Q: {customAiAnswer.question}
          </div>
          <p className="text-slate-800 leading-relaxed">
            {customAiAnswer.shortAnswer}
          </p>
          <div className="pt-1.5 border-t border-blue-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
            <span>Reference: {customAiAnswer.officialRuleReference}</span>
            <span className="font-semibold text-[#005288]">Pro Tip: {customAiAnswer.proTip}</span>
          </div>
        </div>
      )}

      {/* Accordion List of Verified FAQs */}
      <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        {filteredFaqs.map((faq) => {
          const isOpen = expandedId === faq.id;
          return (
            <div key={faq.id} className="bg-white">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : faq.id)}
                className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition"
              >
                <div className="text-xs font-bold text-slate-900">
                  {faq.question}
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 pb-3.5 pt-1 bg-slate-50/70 text-xs space-y-2 border-t border-slate-100">
                  <p className="text-slate-700 leading-relaxed">{faq.shortAnswer}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
                    <span>Policy: {faq.officialRuleReference}</span>
                    <span className="text-[#005288] font-medium">Tip: {faq.proTip}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
