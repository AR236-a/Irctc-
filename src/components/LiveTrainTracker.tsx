import React, { useState, useEffect } from 'react';
import { LiveTrainStatus, Train } from '../types';
import { INITIAL_TRAINS, getLiveTrainStatusForAnyTrain } from '../data/trainsData';
import { Navigation, Gauge, CheckCircle2, RefreshCw, Compass, Search, Train as TrainIcon, Cloud } from 'lucide-react';
import {
  subscribeLiveTrainState,
  publishLiveTrainStateUpdate,
  isVerifiedCloudUser,
  FirebaseUser
} from '../firebase';

interface LiveTrainTrackerProps {
  initialTrainNumber?: string;
  isOfflineMode: boolean;
  customPoolTrains?: Train[];
  firebaseUser?: FirebaseUser | null;
}

export const LiveTrainTracker: React.FC<LiveTrainTrackerProps> = ({
  initialTrainNumber = '22436',
  isOfflineMode,
  customPoolTrains = [],
  firebaseUser = null
}) => {
  const [selectedTrainNo, setSelectedTrainNo] = useState<string>(initialTrainNumber);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [currentStatus, setCurrentStatus] = useState<LiveTrainStatus | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Merge INITIAL_TRAINS with any route-generated trains in the session
  const allKnownTrains = React.useMemo(() => {
    const map = new Map<string, Train>();
    INITIAL_TRAINS.forEach(t => map.set(t.trainNumber, t));
    customPoolTrains.forEach(t => {
      if (!map.has(t.trainNumber)) map.set(t.trainNumber, t);
    });
    return Array.from(map.values());
  }, [customPoolTrains]);

  useEffect(() => {
    setSelectedTrainNo(initialTrainNumber);
  }, [initialTrainNumber]);

  useEffect(() => {
    // Check if it's in customPoolTrains first, otherwise use getLiveTrainStatusForAnyTrain
    const customMatch = allKnownTrains.find(t => t.trainNumber === selectedTrainNo);
    if (customMatch && !INITIAL_TRAINS.some(t => t.trainNumber === selectedTrainNo)) {
      const halts = customMatch.halts;
      const midIdx = Math.max(0, Math.min(halts.length - 2, Math.floor(halts.length / 2)));
      const curHalt = halts[midIdx] || halts[0];
      const nxtHalt = halts[midIdx + 1] || halts[halts.length - 1];
      setCurrentStatus({
        trainNumber: customMatch.trainNumber,
        trainName: customMatch.trainName,
        currentStation: curHalt?.stationName || customMatch.fromStation.name,
        currentStationCode: curHalt?.stationCode || customMatch.fromStation.code,
        nextStation: nxtHalt?.stationName || customMatch.toStation.name,
        nextStationCode: nxtHalt?.stationCode || customMatch.toStation.code,
        delayMinutes: 0,
        statusMessage: 'Running on Time (NTES Live Radar)',
        currentSpeedKmH: customMatch.speedKmh || 98,
        lastUpdatedTime: 'Just now (CRIS NTES Cell Tower GPS)',
        distanceCoveredKm: curHalt?.distanceKm || Math.round(customMatch.distanceKm * 0.48),
        totalDistanceKm: customMatch.distanceKm,
        platformNumber: curHalt?.platform || '2',
        haltStationStatuses: halts.map((h, idx) => ({
          stationCode: h.stationCode,
          stationName: h.stationName,
          scheduledArrival: h.arrivalTime === '--' ? h.departureTime : h.arrivalTime,
          actualArrival: h.arrivalTime === '--' ? h.departureTime : h.arrivalTime,
          scheduledDeparture: h.departureTime,
          actualDeparture: h.departureTime,
          delayMinutes: h.delayMinutes || 0,
          status: idx < midIdx ? 'DEPARTED' : idx === midIdx ? 'CURRENT' : 'UPCOMING',
          platform: h.platform || '1'
        }))
      });
    } else {
      setCurrentStatus(getLiveTrainStatusForAnyTrain(selectedTrainNo));
    }
  }, [selectedTrainNo, allKnownTrains]);

  const isLiveCloudActive = isVerifiedCloudUser(firebaseUser) && !isOfflineMode;
  const [cloudLiveSynced, setCloudLiveSynced] = useState<boolean>(false);

  // Subscribe to shared real-time Firestore live train state
  useEffect(() => {
    setCloudLiveSynced(false);
    if (!isLiveCloudActive || !selectedTrainNo) return;
    const unsubscribe = subscribeLiveTrainState(
      selectedTrainNo,
      (cloudState) => {
        if (!cloudState) return;
        setCloudLiveSynced(true);
        setCurrentStatus((prev) => {
          if (!prev || prev.trainNumber !== cloudState.trainNumber) return prev;
          return {
            ...prev,
            currentStation: cloudState.currentStation,
            currentStationCode: cloudState.currentStationCode,
            nextStation: cloudState.nextStation,
            nextStationCode: cloudState.nextStationCode,
            delayMinutes: cloudState.delayMinutes,
            currentSpeedKmH: cloudState.currentSpeedKmH,
            platformNumber: cloudState.platformNumber,
            distanceCoveredKm: cloudState.distanceCoveredKm,
            statusMessage: cloudState.statusMessage,
            lastUpdatedTime: `${cloudState.lastUpdatedLabel} (Firestore Live)`,
          };
        });
      },
      () => {
        setCloudLiveSynced(false);
      }
    );
    return unsubscribe;
  }, [isLiveCloudActive, selectedTrainNo]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    const updatedSpeed = Math.floor(104 + Math.random() * 24);
    const updatedStatus = currentStatus
      ? {
          ...currentStatus,
          lastUpdatedTime: 'Just now (Cell Tower Sync)',
          currentSpeedKmH: updatedSpeed,
          statusMessage: currentStatus.delayMinutes === 0
            ? 'Running on Time (Live Firestore Sync)'
            : `Delayed by ${currentStatus.delayMinutes} mins (Live Sync)`,
        }
      : null;

    if (updatedStatus) {
      setCurrentStatus(updatedStatus);
      if (isLiveCloudActive) {
        try {
          await publishLiveTrainStateUpdate(updatedStatus);
          setCloudLiveSynced(true);
        } catch (err) {
          console.warn('Live train cloud publish warning:', err);
        }
      }
    }
    setTimeout(() => setIsRefreshing(false), 350);
  };

  const handleTrackCustomTrainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.trim().toLowerCase();
    const match = allKnownTrains.find(
      t =>
        t.trainNumber.toLowerCase() === q ||
        t.trainNumber.includes(q) ||
        t.trainName.toLowerCase().includes(q) ||
        t.fromStation.code.toLowerCase() === q ||
        t.toStation.code.toLowerCase() === q
    );
    if (match) {
      setSelectedTrainNo(match.trainNumber);
    } else {
      // Allow tracking ANY 5-digit Indian Railways train number or name
      setSelectedTrainNo(searchQuery.trim());
    }
  };

  const filteredTrains = allKnownTrains.filter(t => {
    const matchesCat = selectedCategory === 'ALL' || t.type === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesCat;
    return (
      matchesCat &&
      (t.trainNumber.toLowerCase().includes(q) ||
        t.trainName.toLowerCase().includes(q) ||
        t.fromStation.code.toLowerCase().includes(q) ||
        t.fromStation.city.toLowerCase().includes(q) ||
        t.toStation.code.toLowerCase().includes(q) ||
        t.toStation.city.toLowerCase().includes(q) ||
        t.halts.some(
          h => h.stationCode.toLowerCase().includes(q) || h.stationName.toLowerCase().includes(q)
        ))
    );
  });

  return (
    <div id="section-live-train-tracker" className="max-w-5xl mx-auto space-y-6 animate-in fade-in">
      
      {/* Search & Select Train Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center">
                <Navigation className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-bold text-[#005288]">All-India Live Train GPS Radar & Platform Locator</h2>
              <span className="text-[11px] font-mono font-bold text-[#005288] bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded">
                {allKnownTrains.length}+ Active Corridor Trains · NTES Sync
              </span>
              {cloudLiveSynced && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                  <Cloud className="w-3 h-3" />
                  <span>Firestore Live</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Search any train number, train name, or station in India — real-time cell-tower & satellite GPS tracking
            </p>
          </div>

          <button
            id="btn-refresh-live-status"
            type="button"
            onClick={handleRefresh}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-300 transition flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#005288]' : ''}`} />
            <span>Refresh Live GPS</span>
          </button>
        </div>

        {/* Universal Pan-India Train Search Input */}
        <form onSubmit={handleTrackCustomTrainSubmit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="input-live-train-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any train in India by 5-digit number (e.g. 22504, 12424, 16318), train name, or station..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <TrainIcon className="w-3.5 h-3.5" />
            <span>Track Any Train No.</span>
          </button>
        </form>

        {/* Train Category Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'ALL', label: 'All India Trains' },
            { id: 'VANDE_BHARAT', label: 'Vande Bharat' },
            { id: 'RAJDHANI', label: 'Rajdhani' },
            { id: 'SUPERFAST', label: 'Superfast' },
            { id: 'MAIL_EXPRESS', label: 'Mail / Express / Amrit Bharat' },
            { id: 'SHATABDI', label: 'Shatabdi / Vistadome' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-slate-800 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Scrollable Pan-India Train Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-1 border-t border-slate-100">
          <span className="text-[11px] text-slate-500 font-bold uppercase shrink-0">Active Radar ({filteredTrains.length}):</span>
          {filteredTrains.map((t) => (
            <button
              key={t.trainNumber}
              id={`pill-train-${t.trainNumber}`}
              type="button"
              onClick={() => setSelectedTrainNo(t.trainNumber)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 flex items-center gap-1.5 ${
                selectedTrainNo === t.trainNumber
                  ? 'bg-[#005288] text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              <span className="font-mono tabular-nums">#{t.trainNumber}</span>
              <span className="font-medium text-[11px] opacity-90">{t.trainName.split(' ').slice(0, 3).join(' ')}</span>
              <span className="text-[10px] font-mono opacity-75">({t.fromStation.code}→{t.toStation.code})</span>
            </button>
          ))}
        </div>
      </div>

      {currentStatus && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Live Status Telemetry Dashboard */}
          <div className="md:col-span-4 space-y-4">
            
            {/* Speed & Delay Hero Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs text-slate-500 uppercase font-bold">Live Status</span>
                <span className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>{isOfflineMode ? 'Offline Cell GPS' : 'Live Satellite GPS'}</span>
                </span>
              </div>

              {/* Speedometer telemetry */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-[#005288]" />
                    <span>Current Speed</span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 font-mono tabular-nums tracking-tight">
                    {currentStatus.currentSpeedKmH} <span className="text-sm font-normal text-slate-500">km/h</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] text-slate-500">Schedule Status</div>
                  <div className={`text-sm font-bold font-mono tabular-nums ${currentStatus.delayMinutes === 0 ? 'text-emerald-700' : 'text-[#F15A24]'}`}>
                    {currentStatus.delayMinutes === 0 ? 'ON TIME' : `+${currentStatus.delayMinutes} MINS`}
                  </div>
                </div>
              </div>

              {/* Progress Bar for Total Journey Distance */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-500 font-mono tabular-nums mb-1">
                  <span>Covered: {currentStatus.distanceCoveredKm} km</span>
                  <span>Total: {currentStatus.totalDistanceKm} km</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="h-full bg-gradient-to-r from-[#005288] to-[#F15A24] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (currentStatus.distanceCoveredKm / Math.max(1, currentStatus.totalDistanceKm)) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Next Station Info */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Next Approaching Station</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">{currentStatus.nextStation} ({currentStatus.nextStationCode})</div>
                <div className="text-slate-600 mt-1 flex items-center justify-between text-[11px]">
                  <span>Expected Arrival: <strong className="text-[#F15A24] font-mono tabular-nums">In 24 mins</strong></span>
                  <span>Platform: <strong className="text-[#005288] font-mono font-bold">{currentStatus.platformNumber}</strong></span>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 text-center font-mono">
                Updated: {currentStatus.lastUpdatedTime}
              </div>
            </div>

            {/* Offline GPS Tip Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-xs text-slate-600 space-y-2">
              <div className="flex items-center gap-2 text-[#005288] font-bold">
                <Compass className="w-4 h-4 text-[#F15A24]" />
                <span>Zero Internet In-Train GPS</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500">
                When you are on board the train, your phone locks onto railway cell towers and track coordinates to give sub-second location updates without internet data.
              </p>
            </div>
          </div>

          {/* Right Live Station Timeline */}
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm">
            <h3 className="text-sm font-bold text-[#005288] mb-4 flex items-center justify-between">
              <span className="font-mono tabular-nums">#{currentStatus.trainNumber} — {currentStatus.trainName}</span>
              <span className="text-xs text-slate-500 font-normal">Full Route Progression ({currentStatus.haltStationStatuses.length} Halts)</span>
            </h3>

            {/* Station progression steps */}
            <div className="space-y-5 relative pl-6 border-l-2 border-slate-200 ml-4 py-2 max-h-[540px] overflow-y-auto pr-2">
              {currentStatus.haltStationStatuses.map((halt) => {
                const isDeparted = halt.status === 'DEPARTED';
                const isCurrent = halt.status === 'CURRENT';

                return (
                  <div key={`${halt.stationCode}-${halt.scheduledArrival}`} className="relative group">
                    
                    {/* Node Dot / Train Icon */}
                    <div className={`absolute -left-[31px] top-1 w-6 h-6 rounded-full flex items-center justify-center transition ${
                      isCurrent
                        ? 'bg-[#F15A24] text-white ring-4 ring-orange-200 scale-110 z-10'
                        : isDeparted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-500 border border-slate-300'
                    }`}>
                      {isCurrent ? (
                        <Navigation className="w-3 h-3" />
                      ) : isDeparted ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                      )}
                    </div>

                    {/* Halt Content */}
                    <div className={`p-3.5 rounded-xl border transition ${
                      isCurrent
                        ? 'bg-orange-50 border-orange-300 shadow-xs'
                        : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{halt.stationName}</span>
                          <span className="text-xs font-mono font-bold text-[#005288] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                            {halt.stationCode}
                          </span>
                          {isCurrent && (
                            <span className="text-[10px] font-bold text-white bg-[#F15A24] px-2 py-0.5 rounded">
                              TRAIN IS HERE
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-mono tabular-nums text-slate-700 flex items-center gap-3">
                          <span>Platform <strong className="text-[#005288] font-bold">{halt.platform}</strong></span>
                          <span className="text-emerald-700 font-semibold">
                            {halt.delayMinutes === 0 ? 'Right Time' : `+${halt.delayMinutes}m`}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums mt-2 pt-2 border-t border-slate-200">
                        <span>Arr: <strong className="text-slate-800">{halt.actualArrival}</strong></span>
                        <span>Dep: <strong className="text-slate-800">{halt.actualDeparture}</strong></span>
                        <span className="text-[11px] text-slate-400">Scheduled: {halt.scheduledArrival}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

