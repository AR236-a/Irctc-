import React, { useState, useEffect, useRef } from 'react';
import {
  Station,
  Train,
  CoachClass,
  BerthPreference,
  TravelOptimizationStyle,
  UserTravelPreferences,
  AiTrainRecommendation
} from '../types';
import {
  getLocalTravelPreferences,
  subscribeTravelPreferences,
  saveUserTravelPreferences,
  signInWithGoogleFirebase,
  isVerifiedCloudUser,
  FirebaseUser
} from '../firebase';
import {
  Sparkles,
  Armchair,
  SlidersHorizontal,
  Cloud,
  CheckCircle2,
  RefreshCw,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface PersonalisedRecommendationsBarProps {
  fromStation: Station;
  toStation: Station;
  availableTrains: Train[];
  savedPassengersCount: number;
  pastTripsCount: number;
  firebaseUser: FirebaseUser | null;
  onOpenSeatMapForRecommendation: (trainNumber: string, coachClass: CoachClass, estimatedFare: number) => void;
  onOpenItineraryForTrain: (train: Train) => void;
  onPreferencesUpdated?: (prefs: UserTravelPreferences, syncedToCloud: boolean) => void;
}

export const PersonalisedRecommendationsBar: React.FC<PersonalisedRecommendationsBarProps> = ({
  fromStation,
  toStation,
  availableTrains,
  savedPassengersCount,
  pastTripsCount,
  firebaseUser,
  onOpenSeatMapForRecommendation,
  onOpenItineraryForTrain,
  onPreferencesUpdated
}) => {
  const [preferences, setPreferences] = useState<UserTravelPreferences>(() => {
    const localPrefs = getLocalTravelPreferences();
    return {
      ...localPrefs,
      favoriteRoute: localPrefs.favoriteRoute || `${fromStation.code}-${toStation.code}`
    };
  });
  const [showPrefsEditor, setShowPrefsEditor] = useState<boolean>(false);
  const [recommendations, setRecommendations] = useState<AiTrainRecommendation[]>([]);
  const [isLoadingRecs, setIsLoadingRecs] = useState<boolean>(false);
  const [isSyncedCloud, setIsSyncedCloud] = useState<boolean>(false);
  const [recSource, setRecSource] = useState<string>('RailConnect AI');
  const [quotaNotice, setQuotaNotice] = useState<string | null>(null);
  const lastRecKeyRef = useRef<string>('');
  const inFlightKeyRef = useRef<string>('');

  // Real-time Firestore subscription for travel preferences (with local fallback)
  useEffect(() => {
    if (!isVerifiedCloudUser(firebaseUser)) {
      setIsSyncedCloud(false);
      return;
    }

    const unsubscribe = subscribeTravelPreferences(
      firebaseUser.uid,
      (cloudPrefs) => {
        setPreferences(cloudPrefs);
        setIsSyncedCloud(true);
      },
      () => {
        setIsSyncedCloud(false);
      }
    );
    return unsubscribe;
  }, [firebaseUser?.uid, firebaseUser?.emailVerified]);

  const buildRecCacheKey = (activePrefs: UserTravelPreferences) => {
    const trainKey = availableTrains
      .slice(0, 5)
      .map((t) => t.trainNumber)
      .join(',');
    return `irctc_ai_recs_v1:${fromStation.code}:${toStation.code}:${activePrefs.preferredClass}:${activePrefs.travelStyle}:${activePrefs.preferredBerth}:${activePrefs.dietaryPreference}:${trainKey}`;
  };

  // Fetch personalized recommendations when route, trains, or preferences change
  const fetchRecommendations = async (activePrefs: UserTravelPreferences, forceRefresh = false) => {
    const cacheKey = buildRecCacheKey(activePrefs);

    if (!forceRefresh) {
      if (lastRecKeyRef.current === cacheKey || inFlightKeyRef.current === cacheKey) {
        return;
      }
      try {
        const rawCached = sessionStorage.getItem(cacheKey);
        if (rawCached) {
          const parsed = JSON.parse(rawCached) as {
            expiresAt: number;
            recommendations: AiTrainRecommendation[];
            source: string;
            notice?: string | null;
          };
          if (parsed && parsed.expiresAt > Date.now() && Array.isArray(parsed.recommendations)) {
            setRecommendations(parsed.recommendations);
            setRecSource(parsed.source || 'RailConnect AI');
            setQuotaNotice(parsed.notice || null);
            lastRecKeyRef.current = cacheKey;
            return;
          }
          sessionStorage.removeItem(cacheKey);
        }
      } catch {
        // Ignore sessionStorage errors
      }
    }

    inFlightKeyRef.current = cacheKey;
    setIsLoadingRecs(true);
    try {
      const response = await fetch('/api/gemini/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromStation,
          toStation,
          availableTrains,
          userPreferences: activePrefs,
          savedPassengersCount,
          pastTripsCount
        })
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data.recommendations)) {
          const nextSource = data.source || 'RailConnect Personalization AI';
          const nextNotice = data.quotaExceeded && data.notice ? String(data.notice) : null;
          setRecommendations(data.recommendations);
          setRecSource(nextSource);
          setQuotaNotice(nextNotice);
          lastRecKeyRef.current = cacheKey;
          try {
            sessionStorage.setItem(
              cacheKey,
              JSON.stringify({
                expiresAt: Date.now() + 10 * 60 * 1000,
                recommendations: data.recommendations,
                source: nextSource,
                notice: nextNotice
              })
            );
          } catch {
            // Ignore sessionStorage quota errors
          }
        }
      }
    } catch (e) {
      console.warn('Recommendation fetch warning:', e);
    } finally {
      if (inFlightKeyRef.current === cacheKey) {
        inFlightKeyRef.current = '';
      }
      setIsLoadingRecs(false);
    }
  };

  useEffect(() => {
    fetchRecommendations(preferences);
  }, [
    fromStation.code,
    toStation.code,
    availableTrains.length,
    preferences.preferredClass,
    preferences.travelStyle,
    preferences.preferredBerth,
    preferences.dietaryPreference
  ]);

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    const updatedPrefs: UserTravelPreferences = {
      ...preferences,
      favoriteRoute: `${fromStation.code}-${toStation.code}`
    };
    setPreferences(updatedPrefs);
    setShowPrefsEditor(false);
    try {
      const { syncedToCloud } = await saveUserTravelPreferences(updatedPrefs);
      setIsSyncedCloud(syncedToCloud);
      onPreferencesUpdated?.(updatedPrefs, syncedToCloud);
    } catch (err) {
      console.warn('Could not sync preferences to cloud:', err);
    }
    fetchRecommendations(updatedPrefs, true);
  };

  const handleConnectGoogleCloud = async () => {
    await signInWithGoogleFirebase();
  };

  const topRec = recommendations[0];
  const secondaryRec = recommendations[1];

  return (
    <div
      id="section-personalised-recommendations"
      className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-[#005288]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-[#005288]">
                Personalised AI Train &amp; Berth Recommendations
              </h3>
              <span className="text-xs text-slate-500">
                · {recSource}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Tailored for <span className="font-semibold text-slate-700">{fromStation.name} ({fromStation.code}) ➔ {toStation.name} ({toStation.code})</span>
              {' · '}
              Profile: {preferences.preferredClass} Class · {preferences.preferredBerth} Berth · {preferences.dietaryPreference}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {firebaseUser ? (
            <span className="text-xs text-emerald-700 font-medium flex items-center gap-1 px-2.5 py-1 bg-emerald-50 rounded-lg border border-emerald-200 whitespace-nowrap shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isSyncedCloud ? 'Firebase Cloud Synced' : 'Cloud Ready'}</span>
            </span>
          ) : (
            <button
              id="btn-connect-firebase-cloud"
              type="button"
              onClick={handleConnectGoogleCloud}
              className="px-3 py-1.5 text-xs font-semibold text-[#005288] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Cloud className="w-3.5 h-3.5" />
              <span>Sync with Google Cloud</span>
            </button>
          )}

          <button
            id="btn-customize-ai-prefs"
            type="button"
            onClick={() => setShowPrefsEditor(!showPrefsEditor)}
            className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Travel Profile</span>
          </button>

          <button
            type="button"
            onClick={() => fetchRecommendations(preferences, true)}
            disabled={isLoadingRecs}
            title="Refresh AI Recommendations"
            className="p-1.5 text-slate-500 hover:text-[#005288] border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRecs ? 'animate-spin text-[#005288]' : ''}`} />
          </button>
        </div>
      </div>

      {quotaNotice && (
        <div className="flex items-start gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{quotaNotice}</span>
        </div>
      )}

      {/* Preferences Editor Drawer */}
      {showPrefsEditor && (
        <form
          onSubmit={handleSavePreferences}
          className="p-4 bg-slate-50 border border-slate-200 rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Preferred Coach Class
            </label>
            <select
              value={preferences.preferredClass}
              onChange={(e) =>
                setPreferences({ ...preferences, preferredClass: e.target.value as CoachClass })
              }
              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
            >
              <option value="CC">CC - AC Chair Car</option>
              <option value="EC">EC - Executive Chair Car</option>
              <option value="1A">1A - First Class AC</option>
              <option value="2A">2A - AC 2-Tier</option>
              <option value="3A">3A - AC 3-Tier</option>
              <option value="3E">3E - AC 3 Economy</option>
              <option value="EV">EV - Vistadome Coach</option>
              <option value="SL">SL - Sleeper Class</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Preferred Seat / Berth
            </label>
            <select
              value={preferences.preferredBerth}
              onChange={(e) =>
                setPreferences({ ...preferences, preferredBerth: e.target.value as BerthPreference })
              }
              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
            >
              <option value="LB">LB - Lower Berth</option>
              <option value="WS">WS - Window Seat</option>
              <option value="UB">UB - Upper Berth</option>
              <option value="SL">SL - Side Lower</option>
              <option value="SU">SU - Side Upper</option>
              <option value="AS">AS - Aisle Seat</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Optimization Style
            </label>
            <select
              value={preferences.travelStyle}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  travelStyle: e.target.value as TravelOptimizationStyle
                })
              }
              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
            >
              <option value="FASTEST">Fastest Express</option>
              <option value="COMFORT_SENIOR">Senior / Family Comfort</option>
              <option value="TATKAL_PRO">Tatkal High-Confirm</option>
              <option value="BUDGET">Economical Value</option>
              <option value="SCENIC">Scenic / Vistadome</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Onboard Catering
            </label>
            <select
              value={preferences.dietaryPreference}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  dietaryPreference: e.target.value as UserTravelPreferences['dietaryPreference']
                })
              }
              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800"
            >
              <option value="VEG">Pure Vegetarian</option>
              <option value="JAIN">Jain Meal</option>
              <option value="NON_VEG">Non-Vegetarian</option>
              <option value="NO_FOOD">No Catering</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="w-full py-1.5 px-3 bg-[#005288] hover:bg-[#003d66] text-white text-xs font-bold rounded-lg transition whitespace-nowrap"
            >
              Save &amp; Refresh AI
            </button>
          </div>
        </form>
      )}

      {/* Recommendations Cards Grid */}
      {topRec && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Primary Recommendation Card (8 cols) */}
          <div className="lg:col-span-8 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-emerald-700 font-mono tabular-nums">
                    {topRec.matchScorePercent}% Profile Match
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="font-mono font-bold text-[#005288]">
                    #{topRec.trainNumber}
                  </span>
                  <span className="font-bold text-sm text-slate-900">
                    {topRec.trainName}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="font-mono font-semibold text-slate-700">
                    Class {topRec.recommendedClass} ({topRec.recommendedBerth})
                  </span>
                </div>

                <div className="text-sm font-bold font-mono tabular-nums text-slate-900">
                  ₹{topRec.estimatedFare.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="text-xs font-semibold text-slate-800">
                {topRec.headlineReason}
              </div>

              <div className="text-xs text-slate-600">
                {topRec.berthComfortNote}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-500">
                {topRec.personalizationFactors.map((factor, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{factor}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const foundTrain =
                    availableTrains.find((t) => t.trainNumber === topRec.trainNumber) ||
                    availableTrains[0];
                  if (foundTrain) {
                    onOpenItineraryForTrain(foundTrain);
                  }
                }}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 text-[#005288] border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Generate Trip Itinerary for #{topRec.trainNumber}</span>
              </button>

              <button
                id="btn-rec-auto-open-seatmap"
                type="button"
                onClick={() =>
                  onOpenSeatMapForRecommendation(
                    topRec.trainNumber,
                    topRec.recommendedClass as CoachClass,
                    topRec.estimatedFare
                  )
                }
                className="px-4 py-2 bg-[#F15A24] hover:bg-[#d84e1d] text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
              >
                <Armchair className="w-3.5 h-3.5" />
                <span>Auto-Open Seat Map ({topRec.recommendedClass})</span>
              </button>
            </div>
          </div>

          {/* Secondary Recommendation Card (4 cols) */}
          {secondaryRec && (
            <div className="lg:col-span-4 p-4 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-slate-600">
                    Alternative · {secondaryRec.matchScorePercent}% Match
                  </span>
                  <span className="font-mono font-bold tabular-nums text-slate-900">
                    ₹{secondaryRec.estimatedFare.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="font-bold text-xs text-[#005288]">
                  #{secondaryRec.trainNumber} {secondaryRec.trainName} ({secondaryRec.recommendedClass})
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {secondaryRec.headlineReason}
                </p>
                <p className="text-[11px] text-slate-500">
                  {secondaryRec.berthComfortNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenSeatMapForRecommendation(
                    secondaryRec.trainNumber,
                    secondaryRec.recommendedClass as CoachClass,
                    secondaryRec.estimatedFare
                  )
                }
                className="w-full py-2 bg-[#005288] hover:bg-[#003d66] text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Armchair className="w-3.5 h-3.5" />
                <span>Open Seat Map ({secondaryRec.recommendedClass})</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
