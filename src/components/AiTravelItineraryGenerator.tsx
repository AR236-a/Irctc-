import React, { useState, useEffect } from 'react';
import {
  Station,
  Train,
  CoachClass,
  ItineraryTheme,
  AiTravelItinerary
} from '../types';
import {
  getLocalSavedItineraries,
  subscribeSavedItineraries,
  saveItineraryToCloudAndLocal,
  archiveItineraryInCloud,
  isVerifiedCloudUser,
  FirebaseUser
} from '../firebase';
import Markdown from 'react-markdown';
import {
  Map,
  Calendar,
  CloudUpload,
  CheckCircle2,
  Armchair,
  RefreshCw,
  BookOpen,
  Clock,
  Utensils,
  Trash2
} from 'lucide-react';

interface AiTravelItineraryGeneratorProps {
  fromStation: Station;
  toStation: Station;
  availableTrains: Train[];
  focusedTrain?: Train | null;
  firebaseUser: FirebaseUser | null;
  onOpenSeatMapForTrain: (train: Train, coachClass: CoachClass, fare: number) => void;
  onNotifyToast?: (title: string, message: string, type?: 'ALERT' | 'SUCCESS' | 'INFO') => void;
}

const ITINERARY_THEMES: Array<{ id: ItineraryTheme; label: string }> = [
  { id: 'HERITAGE', label: 'Heritage & Culture' },
  { id: 'PILGRIMAGE', label: 'Spiritual & Temple Circuit' },
  { id: 'FAMILY', label: 'Family Sightseeing' },
  { id: 'BUDGET', label: 'Backpacker & Budget' },
  { id: 'LUXURY', label: 'Royal & Executive' },
  { id: 'BUSINESS', label: 'Express Business Transit' }
];

export const AiTravelItineraryGenerator: React.FC<AiTravelItineraryGeneratorProps> = ({
  fromStation,
  toStation,
  availableTrains,
  focusedTrain,
  firebaseUser,
  onOpenSeatMapForTrain,
  onNotifyToast
}) => {
  const [selectedTrainNumber, setSelectedTrainNumber] = useState<string>(
    focusedTrain?.trainNumber || availableTrains[0]?.trainNumber || '22436'
  );
  const [daysCount, setDaysCount] = useState<number>(3);
  const [travelTheme, setTravelTheme] = useState<ItineraryTheme>('HERITAGE');
  const [dietaryPreference, setDietaryPreference] = useState<'VEG' | 'NON_VEG' | 'JAIN'>('VEG');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isSavingCloud, setIsSavingCloud] = useState<boolean>(false);
  const [activeItinerary, setActiveItinerary] = useState<AiTravelItinerary | null>(null);
  const [savedItineraries, setSavedItineraries] = useState<AiTravelItinerary[]>([]);
  const [showSavedDrawer, setShowSavedDrawer] = useState<boolean>(false);

  useEffect(() => {
    if (focusedTrain?.trainNumber) {
      setSelectedTrainNumber(focusedTrain.trainNumber);
    } else if (availableTrains[0]?.trainNumber && !availableTrains.some(t => t.trainNumber === selectedTrainNumber)) {
      setSelectedTrainNumber(availableTrains[0].trainNumber);
    }
  }, [focusedTrain, availableTrains]);

  useEffect(() => {
    const localItems = getLocalSavedItineraries();
    setSavedItineraries(localItems);

    if (!isVerifiedCloudUser(firebaseUser)) {
      return;
    }

    const unsubscribe = subscribeSavedItineraries(
      firebaseUser.uid,
      (cloudItems) => {
        setSavedItineraries(cloudItems);
      },
      () => {
        setSavedItineraries(localItems);
      }
    );
    return unsubscribe;
  }, [firebaseUser?.uid, firebaseUser?.emailVerified]);

  const activeTrain =
    availableTrains.find((t) => t.trainNumber === selectedTrainNumber) ||
    focusedTrain ||
    availableTrains[0];

  const handleGenerateItinerary = async () => {
    if (!activeTrain) return;
    setIsGenerating(true);
    try {
      const response = await fetch('/api/gemini/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromStation,
          toStation,
          train: activeTrain,
          daysCount,
          travelTheme,
          dietaryPreference
        })
      });

      if (response.ok) {
        const data: AiTravelItinerary = await response.json();
        setActiveItinerary(data);
      }
    } catch (err) {
      console.error('Itinerary generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveItinerary = async () => {
    if (!activeItinerary) return;
    setIsSavingCloud(true);
    try {
      const { savedItinerary, syncedToCloud } = await saveItineraryToCloudAndLocal(activeItinerary);
      setActiveItinerary(savedItinerary);
      setSavedItineraries((prev) => [
        savedItinerary,
        ...prev.filter((i) => i.id !== savedItinerary.id)
      ]);
      onNotifyToast?.(
        syncedToCloud ? 'Itinerary Synced to Firebase Cloud' : 'Itinerary Saved Locally',
        syncedToCloud
          ? `"${savedItinerary.title}" saved to your Firebase Firestore account.`
          : `"${savedItinerary.title}" saved to your browser storage.`,
        'SUCCESS'
      );
    } catch (err) {
      console.warn('Save itinerary warning:', err);
    } finally {
      setIsSavingCloud(false);
    }
  };

  return (
    <div
      id="section-ai-itinerary-generator"
      className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#005288] text-white flex items-center justify-center shrink-0">
            <Map className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              AI Rail-Timed Travel Itinerary Generator
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Builds day-by-day destination plans synced to your train arrival, station cloakrooms &amp; return schedule
            </p>
          </div>
        </div>

        <button
          id="btn-toggle-saved-itineraries"
          type="button"
          onClick={() => setShowSavedDrawer(!showSavedDrawer)}
          className="px-3 py-1.5 text-xs font-semibold text-[#005288] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Saved Itineraries ({savedItineraries.length})</span>
        </button>
      </div>

      {/* Saved Itineraries Drawer */}
      {showSavedDrawer && (
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
          <div className="text-xs font-bold text-slate-800">
            Your Saved Rail Itineraries (Firebase Cloud &amp; Local)
          </div>
          {savedItineraries.length === 0 ? (
            <p className="text-xs text-slate-500">
              No saved itineraries yet. Generate a rail itinerary below and click &quot;Save Itinerary&quot; to sync it.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {savedItineraries.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 bg-white hover:bg-blue-50/50 border border-slate-200 rounded-lg text-left transition flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveItinerary(item);
                      setShowSavedDrawer(false);
                    }}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="text-xs font-bold text-[#005288] truncate">{item.title}</div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      {item.fromStationCode} ➔ {item.toStationCode} · #{item.trainNumber} · {item.daysCount} Days
                    </div>
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-semibold text-emerald-700">
                      {item.syncedToFirebase ? 'Live' : 'Local'}
                    </span>
                    <button
                      type="button"
                      title="Archive itinerary"
                      onClick={() => {
                        setSavedItineraries((prev) => prev.filter((i) => i.id !== item.id));
                        if (item.syncedToFirebase) {
                          archiveItineraryInCloud(item.id).catch(() => {});
                        }
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        {/* Select Train */}
        <div className="lg:col-span-4">
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Anchor Train Schedule
          </label>
          <select
            id="select-itinerary-train"
            value={selectedTrainNumber}
            onChange={(e) => setSelectedTrainNumber(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
          >
            {availableTrains.map((t) => (
              <option key={t.trainNumber} value={t.trainNumber}>
                #{t.trainNumber} {t.trainName} ({t.departureTime} ➔ {t.arrivalTime})
              </option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div className="lg:col-span-2">
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Trip Duration
          </label>
          <select
            id="select-itinerary-days"
            value={daysCount}
            onChange={(e) => setDaysCount(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 font-mono tabular-nums"
          >
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <option key={d} value={d}>
                {d} {d === 1 ? 'Day Trip' : 'Days'}
              </option>
            ))}
          </select>
        </div>

        {/* Theme */}
        <div className="lg:col-span-3">
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Travel Theme
          </label>
          <select
            id="select-itinerary-theme"
            value={travelTheme}
            onChange={(e) => setTravelTheme(e.target.value as ItineraryTheme)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
          >
            {ITINERARY_THEMES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Dietary */}
        <div className="lg:col-span-3 flex items-center gap-2">
          <div className="flex-1">
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Dining &amp; E-Catering
            </label>
            <select
              value={dietaryPreference}
              onChange={(e) => setDietaryPreference(e.target.value as 'VEG' | 'NON_VEG' | 'JAIN')}
              className="w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
            >
              <option value="VEG">Vegetarian</option>
              <option value="JAIN">Jain Food</option>
              <option value="NON_VEG">Non-Veg</option>
            </select>
          </div>

          <button
            id="btn-generate-ai-itinerary"
            type="button"
            onClick={handleGenerateItinerary}
            disabled={isGenerating}
            className="px-4 py-2 bg-[#005288] hover:bg-[#003d66] text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0 h-[34px] mt-auto disabled:opacity-60"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Building...</span>
              </>
            ) : (
              <>
                <Calendar className="w-3.5 h-3.5" />
                <span>Generate Plan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Itinerary Display */}
      {activeItinerary && (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h4 className="text-sm font-bold text-[#005288]">{activeItinerary.title}</h4>
              <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
                <span className="font-mono font-semibold text-slate-700">
                  {activeItinerary.fromStationCode} ➔ {activeItinerary.toStationCode}
                </span>
                <span>·</span>
                <span className="font-mono">
                  Train #{activeItinerary.trainNumber} ({activeItinerary.trainName})
                </span>
                {activeItinerary.estimatedLocalBudgetInr > 0 && (
                  <>
                    <span>·</span>
                    <span className="font-mono tabular-nums font-semibold text-emerald-700">
                      Est. Local Stay &amp; Transit: ₹{activeItinerary.estimatedLocalBudgetInr.toLocaleString('en-IN')}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-save-itinerary-cloud"
                type="button"
                onClick={handleSaveItinerary}
                disabled={isSavingCloud}
                className="px-3 py-1.5 bg-white hover:bg-blue-50 text-[#005288] border border-blue-200 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                {activeItinerary.syncedToFirebase ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Saved to Cloud</span>
                  </>
                ) : (
                  <>
                    <CloudUpload className="w-3.5 h-3.5" />
                    <span>{isSavingCloud ? 'Saving...' : 'Save Itinerary'}</span>
                  </>
                )}
              </button>

              {activeTrain && (
                <button
                  id="btn-itinerary-open-seatmap"
                  type="button"
                  onClick={() => {
                    const defaultCls = activeTrain.classes[0] || {
                      coachClass: 'CC' as CoachClass,
                      currentFare: 1750
                    };
                    onOpenSeatMapForTrain(
                      activeTrain,
                      defaultCls.coachClass,
                      defaultCls.currentFare
                    );
                  }}
                  className="px-3.5 py-1.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Armchair className="w-3.5 h-3.5" />
                  <span>Select Seats on #{activeTrain.trainNumber}</span>
                </button>
              )}
            </div>
          </div>

          {/* Structured Day Cards (if present) or Markdown */}
          {activeItinerary.days && activeItinerary.days.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeItinerary.days.map((day) => (
                <div
                  key={day.dayNumber}
                  className="p-3.5 bg-white border border-slate-200 rounded-lg flex flex-col justify-between space-y-2.5 text-xs"
                >
                  <div className="space-y-2">
                    <div className="font-bold text-slate-900 border-b border-slate-100 pb-1.5">
                      {day.dayTitle}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Morning: </span>
                      <span className="text-slate-600">{day.morningPlan}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Afternoon: </span>
                      <span className="text-slate-600">{day.afternoonPlan}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Evening: </span>
                      <span className="text-slate-600">{day.eveningPlan}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-1 text-[11px]">
                    <div className="text-[#005288] flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{day.railwayTransitTip}</span>
                    </div>
                    <div className="text-slate-600 flex items-start gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#F15A24] shrink-0 mt-0.5" />
                      <span>{day.localFoodHighlight}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-3.5 bg-white border border-slate-200 rounded-lg text-xs leading-relaxed">
              <Markdown>{activeItinerary.itineraryMarkdown}</Markdown>
            </div>
          )}

          {/* Station & Packing Tips */}
          {activeItinerary.packingAndStationTips && activeItinerary.packingAndStationTips.length > 0 && (
            <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs space-y-1">
              <div className="font-bold text-slate-800">
                Station Cloakroom, Lounge &amp; Boarding Checklist:
              </div>
              <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                {activeItinerary.packingAndStationTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
