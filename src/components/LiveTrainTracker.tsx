import React, { useState, useEffect } from 'react';
import { Train, LiveTrainStatus } from '../types';
import { INITIAL_TRAINS, MOCK_LIVE_STATUSES } from '../data/trainsData';
import { Navigation, Gauge, CheckCircle2, RefreshCw, Compass } from 'lucide-react';

interface LiveTrainTrackerProps {
  initialTrainNumber?: string;
  isOfflineMode: boolean;
}

export const LiveTrainTracker: React.FC<LiveTrainTrackerProps> = ({
  initialTrainNumber = '22436',
  isOfflineMode
}) => {
  const [selectedTrainNo, setSelectedTrainNo] = useState<string>(initialTrainNumber);
  const [currentStatus, setCurrentStatus] = useState<LiveTrainStatus | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const currentTrain = INITIAL_TRAINS.find(t => t.trainNumber === selectedTrainNo) || INITIAL_TRAINS[0];

  useEffect(() => {
    const status = MOCK_LIVE_STATUSES[selectedTrainNo] || {
      trainNumber: currentTrain.trainNumber,
      trainName: currentTrain.trainName,
      currentStation: currentTrain.halts[1]?.stationName || 'Kanpur Central',
      currentStationCode: currentTrain.halts[1]?.stationCode || 'CNB',
      nextStation: currentTrain.halts[2]?.stationName || 'Prayagraj Junction',
      nextStationCode: currentTrain.halts[2]?.stationCode || 'PRYJ',
      delayMinutes: 0,
      statusMessage: 'Running Exactly on Time',
      currentSpeedKmH: 125,
      lastUpdatedTime: 'Just now (Cell Tower GPS)',
      distanceCoveredKm: 440,
      totalDistanceKm: currentTrain.distanceKm,
      platformNumber: currentTrain.halts[1]?.platform || '1',
      haltStationStatuses: currentTrain.halts.map((h, idx) => ({
        stationCode: h.stationCode,
        stationName: h.stationName,
        scheduledArrival: h.arrivalTime,
        actualArrival: h.arrivalTime,
        scheduledDeparture: h.departureTime,
        actualDeparture: h.departureTime,
        delayMinutes: 0,
        status: idx === 0 ? 'DEPARTED' : idx === 1 ? 'CURRENT' : 'UPCOMING',
        platform: h.platform
      }))
    };
    setCurrentStatus(status);
  }, [selectedTrainNo, currentTrain]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      if (currentStatus) {
        setCurrentStatus({
          ...currentStatus,
          lastUpdatedTime: 'Just now (Cell Tower Sync)',
          currentSpeedKmH: Math.floor(110 + Math.random() * 25)
        });
      }
    }, 600);
  };

  const handleSelectTrain = (num: string) => {
    setSelectedTrainNo(num);
  };

  return (
    <div id="section-live-train-tracker" className="max-w-5xl mx-auto space-y-6 animate-in fade-in">
      
      {/* Search & Select Train Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center">
                <Navigation className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-bold text-[#005288]">Live Train GPS Status & Platform Locator</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Accurate GPS cell-tower tracking — works seamlessly even inside tunnels and remote areas
            </p>
          </div>

          <button
            id="btn-refresh-live-status"
            type="button"
            onClick={handleRefresh}
            className="px-3.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-300 transition flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#005288]' : ''}`} />
            <span>Refresh Live GPS</span>
          </button>
        </div>

        {/* Quick Train Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-slate-600 font-semibold shrink-0">Popular Trains:</span>
          {INITIAL_TRAINS.map((t) => (
            <button
              key={t.trainNumber}
              id={`pill-train-${t.trainNumber}`}
              type="button"
              onClick={() => handleSelectTrain(t.trainNumber)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 flex items-center gap-1.5 ${
                selectedTrainNo === t.trainNumber
                  ? 'bg-[#005288] text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              <span>{t.trainNumber}</span>
              <span className="font-medium text-[11px] opacity-80">{t.trainName.split(' ')[0]}</span>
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
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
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
                  <div className="text-3xl font-bold text-slate-900 font-mono tracking-tight">
                    {currentStatus.currentSpeedKmH} <span className="text-sm font-normal text-slate-500">km/h</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] text-slate-500">Schedule Status</div>
                  <div className={`text-sm font-bold ${currentStatus.delayMinutes === 0 ? 'text-emerald-700' : 'text-[#F15A24]'}`}>
                    {currentStatus.delayMinutes === 0 ? 'ON TIME' : `+${currentStatus.delayMinutes} MINS`}
                  </div>
                </div>
              </div>

              {/* Progress Bar for Total Journey Distance */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                  <span>Covered: {currentStatus.distanceCoveredKm} km</span>
                  <span>Total: {currentStatus.totalDistanceKm} km</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="h-full bg-gradient-to-r from-[#005288] to-[#F15A24] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (currentStatus.distanceCoveredKm / currentStatus.totalDistanceKm) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Next Station Info */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <div className="text-[10px] text-slate-500 uppercase font-bold">Next Approaching Station</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">{currentStatus.nextStation} ({currentStatus.nextStationCode})</div>
                <div className="text-slate-600 mt-1 flex items-center justify-between text-[11px]">
                  <span>Expected Arrival: <strong className="text-[#F15A24] font-mono">In 28 mins</strong></span>
                  <span>Platform: <strong className="text-[#005288] font-bold">{currentStatus.platformNumber}</strong></span>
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
              <span>{currentTrain.trainNumber} - {currentTrain.trainName}</span>
              <span className="text-xs text-slate-500 font-normal">Full Route Progression</span>
            </h3>

            {/* Station progression steps */}
            <div className="space-y-6 relative pl-6 border-l-2 border-slate-200 ml-4 py-2">
              {currentStatus.haltStationStatuses.map((halt) => {
                const isDeparted = halt.status === 'DEPARTED';
                const isCurrent = halt.status === 'CURRENT';

                return (
                  <div key={halt.stationCode} className="relative group">
                    
                    {/* Node Dot / Train Icon */}
                    <div className={`absolute -left-[31px] top-1 w-6 h-6 rounded-full flex items-center justify-center transition ${
                      isCurrent
                        ? 'bg-[#F15A24] text-white ring-4 ring-orange-200 scale-110 z-10'
                        : isDeparted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-500 border border-slate-300'
                    }`}>
                      {isCurrent ? (
                        <Navigation className="w-3 h-3 animate-pulse" />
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
                            <span className="text-[10px] font-bold text-white bg-[#F15A24] px-2 py-0.5 rounded-full animate-pulse">
                              TRAIN IS HERE
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-mono text-slate-700 flex items-center gap-3">
                          <span>Platform <strong className="text-[#005288] font-bold">{halt.platform}</strong></span>
                          <span className="text-emerald-700 font-semibold">Right Time</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 mt-2 pt-2 border-t border-slate-200">
                        <span>Arr: <strong className="text-slate-800 font-mono">{halt.actualArrival}</strong></span>
                        <span>Dep: <strong className="text-slate-800 font-mono">{halt.actualDeparture}</strong></span>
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
