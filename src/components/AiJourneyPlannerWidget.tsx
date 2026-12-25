import React, { useState } from 'react';
import {
  Station,
  QuotaType,
  CoachClass,
  Train,
  TravelOptimizationStyle,
  AiJourneyPlanResponse,
  AiJourneyPlanOption
} from '../types';
import { getAllStationsList } from '../data/allIndianStations';
import {
  Compass,
  Armchair,
  RefreshCw,
  ArrowRight,
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface AiJourneyPlannerWidgetProps {
  fromStation: Station;
  toStation: Station;
  journeyDate: string;
  selectedQuota: QuotaType;
  availableTrains: Train[];
  onApplyRouteAndOpenSeatMap: (
    originStation: Station,
    destStation: Station,
    quota: QuotaType,
    trainNumber: string,
    coachClass: CoachClass,
    estimatedFare: number
  ) => void;
}

const OPTIMIZATION_MODES: Array<{ id: TravelOptimizationStyle; label: string }> = [
  { id: 'FASTEST', label: 'Fastest Arrival' },
  { id: 'COMFORT_SENIOR', label: 'Senior & Family Lower Berth' },
  { id: 'TATKAL_PRO', label: 'Tatkal 10 AM High-Confirm' },
  { id: 'BUDGET', label: 'Lowest Fare Value' },
  { id: 'SCENIC', label: 'Daytime & Vistadome' }
];

const QUICK_INTENT_EXAMPLES = [
  'Morning Vande Bharat from Delhi to Varanasi with Window Seat',
  'Overnight AC sleeper for 2 senior citizens with Lower Berth',
  'Mumbai to Goa scenic Vistadome glass coach weekend trip',
  'Fastest confirmed Tatkal train from Bengaluru to Chennai'
];

export const AiJourneyPlannerWidget: React.FC<AiJourneyPlannerWidgetProps> = ({
  fromStation,
  toStation,
  journeyDate,
  selectedQuota,
  availableTrains,
  onApplyRouteAndOpenSeatMap
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [intentPrompt, setIntentPrompt] = useState<string>('');
  const [travelStyle, setTravelStyle] = useState<TravelOptimizationStyle>('FASTEST');
  const [isPlanning, setIsPlanning] = useState<boolean>(false);
  const [planResult, setPlanResult] = useState<AiJourneyPlanResponse | null>(null);

  const handleGeneratePlan = async (customPrompt?: string) => {
    const queryText = (customPrompt !== undefined ? customPrompt : intentPrompt).trim();
    if (customPrompt !== undefined) {
      setIntentPrompt(customPrompt);
    }

    setIsPlanning(true);
    try {
      const response = await fetch('/api/gemini/journey-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: queryText,
          fromStation,
          toStation,
          journeyDate,
          quota: selectedQuota,
          travelStyle,
          availableTrains
        })
      });

      if (response.ok) {
        const data: AiJourneyPlanResponse = await response.json();
        setPlanResult(data);
      }
    } catch (err) {
      console.error('AI Journey Planner error:', err);
    } finally {
      setIsPlanning(false);
    }
  };

  const handleBookOptionAndOpenSeatMap = (option: AiJourneyPlanOption) => {
    const allStations = getAllStationsList();
    const matchedOrigin =
      allStations.find((s) => s.code.toUpperCase() === option.fromStationCode?.toUpperCase()) ||
      fromStation;
    const matchedDest =
      allStations.find((s) => s.code.toUpperCase() === option.toStationCode?.toUpperCase()) ||
      toStation;

    onApplyRouteAndOpenSeatMap(
      matchedOrigin,
      matchedDest,
      (option.recommendedQuota as QuotaType) || selectedQuota,
      option.trainNumber,
      (option.recommendedClass as CoachClass) || 'CC',
      option.estimatedFareInr || 1750
    );
  };

  return (
    <div
      id="section-ai-journey-planner"
      className="mt-5 pt-4 border-t border-slate-200 bg-slate-50/70 -mx-5 md:-mx-6 px-5 md:px-6 pb-2 rounded-b-xl"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#005288] text-white flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900">AI Smart Journey Planner</h3>
              <span className="text-xs text-slate-500">
                · Natural-Language Route, Berth &amp; Quota Optimizer
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Describe your trip in plain English or pick an optimization mode to auto-launch the best train&apos;s seat map
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-3 py-1.5 text-xs font-semibold text-[#005288] hover:bg-blue-50 rounded-lg border border-slate-200 bg-white transition flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <span>{isExpanded ? 'Hide AI Planner' : 'Open AI Planner'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-3">
          {/* Optimization Priority Segmented Control */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-600 mr-1">Priority:</span>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              {OPTIMIZATION_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTravelStyle(mode.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                    travelStyle === mode.id
                      ? 'bg-[#005288] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Natural Language Input Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              id="input-ai-journey-planner"
              type="text"
              value={intentPrompt}
              onChange={(e) => setIntentPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGeneratePlan()}
              placeholder={`e.g. "Best ${travelStyle.toLowerCase().replace('_', ' ')} train from ${fromStation.name} to ${toStation.name} with confirmed lower berth"`}
              className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005288]"
            />
            <button
              id="btn-run-ai-journey-plan"
              type="button"
              onClick={() => handleGeneratePlan()}
              disabled={isPlanning}
              className="px-4 py-2.5 bg-[#005288] hover:bg-[#003d66] text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {isPlanning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Analyzing Routes...</span>
                </>
              ) : (
                <>
                  <Compass className="w-3.5 h-3.5" />
                  <span>Plan Journey with AI</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Intent Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-[11px] text-slate-500 shrink-0">Try:</span>
            {QUICK_INTENT_EXAMPLES.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleGeneratePlan(sample)}
                className="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-600 hover:text-[#005288] border border-slate-200 rounded-md text-[11px] font-medium transition whitespace-nowrap shrink-0"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* AI Journey Plan Output */}
          {planResult && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 mt-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div>
                  <div className="text-xs font-bold text-[#005288]">
                    {planResult.strategyHeadline}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Route: <span className="font-mono font-semibold text-slate-800">{planResult.detectedOriginCode} ➔ {planResult.detectedDestinationCode}</span>
                    {' · '}
                    Recommended Quota: <span className="font-mono font-semibold text-slate-800">{planResult.recommendedQuota}</span>
                    {' · '}
                    <span>{planResult.source}</span>
                  </div>
                </div>
              </div>

              {/* Top Recommended Train Card */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Top AI Pick</span>
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-mono font-bold text-xs text-[#005288]">
                      #{planResult.topRecommendation.trainNumber}
                    </span>
                    <span className="font-bold text-sm text-slate-900">
                      {planResult.topRecommendation.trainName}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="text-xs font-mono tabular-nums font-semibold text-slate-700">
                      Class {planResult.topRecommendation.recommendedClass} ({planResult.topRecommendation.recommendedBerth} Berth)
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {planResult.topRecommendation.aiReasoning}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {planResult.topRecommendation.travelTimeSummary}
                    </span>
                    <span>·</span>
                    <span className="font-mono tabular-nums font-semibold text-emerald-700">
                      {planResult.topRecommendation.confirmationChancePercent}% CNF Probability
                    </span>
                    <span>·</span>
                    <span className="text-slate-600">
                      Tip: {planResult.topRecommendation.proBookingTip}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0 w-full lg:w-auto border-t lg:border-t-0 pt-2.5 lg:pt-0 border-slate-200">
                  <div className="text-left lg:text-right">
                    <div className="text-[10px] text-slate-500">Est. Dynamic Fare</div>
                    <div className="text-base font-bold font-mono tabular-nums text-slate-900">
                      ₹{planResult.topRecommendation.estimatedFareInr.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <button
                    id="btn-ai-planner-open-seatmap"
                    type="button"
                    onClick={() => handleBookOptionAndOpenSeatMap(planResult.topRecommendation)}
                    className="px-4 py-2 bg-[#F15A24] hover:bg-[#d84e1d] text-white text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <Armchair className="w-3.5 h-3.5" />
                    <span>Book &amp; Open Seat Map</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Alternative Options */}
              {planResult.alternativeOptions && planResult.alternativeOptions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                  {planResult.alternativeOptions.map((alt, i) => (
                    <div
                      key={`${alt.trainNumber}_${i}`}
                      className="p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="font-mono font-bold text-[#005288]">#{alt.trainNumber}</span>
                          <span className="font-bold text-slate-800 truncate">{alt.trainName}</span>
                          <span className="text-slate-400">·</span>
                          <span className="font-mono tabular-nums text-slate-600">{alt.recommendedClass}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 truncate mt-0.5">
                          {alt.aiReasoning}
                        </div>
                        <div className="text-[11px] font-mono tabular-nums text-slate-600 mt-1">
                          ₹{alt.estimatedFareInr.toLocaleString('en-IN')} · {alt.confirmationChancePercent}% CNF
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleBookOptionAndOpenSeatMap(alt)}
                        className="px-3 py-1.5 bg-[#005288] hover:bg-[#003d66] text-white text-[11px] font-bold rounded-md transition whitespace-nowrap shrink-0 flex items-center gap-1"
                      >
                        <Armchair className="w-3 h-3" />
                        <span>Seat Map</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
