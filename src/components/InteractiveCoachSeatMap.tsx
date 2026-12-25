import React, { useState, useMemo, useEffect } from 'react';
import { CoachClass, SeatInfo, Train } from '../types';
import { generateCoachSeats, BERTH_LABELS } from '../data/trainsData';
import { subscribeCoachSeatInventory, isVerifiedCloudUser, FirebaseUser } from '../firebase';
import { getOrderedTrainHalts, computeRouteSegment } from '../utils/segmentRoute';
import { Sparkles, Check, X, Users, Eye, Info, ChevronRight, Cloud, MapPin, ArrowLeftRight } from 'lucide-react';

interface InteractiveCoachSeatMapProps {
  train?: Train;
  trainNumber: string;
  trainName: string;
  coachClass: CoachClass;
  coachName: string;
  allCoachesInClass: string[];
  onCoachChange: (coach: string) => void;
  selectedSeats: SeatInfo[];
  onToggleSeat: (seat: SeatInfo) => void;
  maxSeats: number;
  onConfirmSelection: () => void;
  onClose: () => void;
  currentFare: number;
  isTatkal: boolean;
  journeyDate?: string;
  firebaseUser?: FirebaseUser | null;
  isOfflineMode?: boolean;
  onLiveConflict?: (seatLabel: string) => void;
  boardingCode?: string;
  destinationCode?: string;
  onBoardingChange?: (code: string) => void;
  onDestinationChange?: (code: string) => void;
  onChangeRoute?: () => void;
}

export const InteractiveCoachSeatMap: React.FC<InteractiveCoachSeatMapProps> = ({
  train,
  trainNumber,
  trainName,
  coachClass,
  coachName,
  allCoachesInClass,
  onCoachChange,
  selectedSeats,
  onToggleSeat,
  maxSeats,
  onConfirmSelection,
  onClose,
  currentFare,
  isTatkal,
  journeyDate = new Date().toISOString().split('T')[0],
  firebaseUser = null,
  isOfflineMode = false,
  onLiveConflict,
  boardingCode,
  destinationCode,
  onBoardingChange,
  onDestinationChange,
  onChangeRoute
}) => {
  const [liveOccupiedNumbers, setLiveOccupiedNumbers] = useState<number[]>([]);
  const [liveRevision, setLiveRevision] = useState<number | null>(null);
  const isLiveSyncEnabled = isVerifiedCloudUser(firebaseUser) && !isOfflineMode;

  const halts = useMemo(() => (train ? getOrderedTrainHalts(train) : []), [train]);
  const segment = useMemo(
    () => (train ? computeRouteSegment(train, currentFare, boardingCode, destinationCode) : null),
    [train, currentFare, boardingCode, destinationCode]
  );
  const effectiveFare = segment ? segment.segmentFare : currentFare;
  const boardingIdx = useMemo(
    () => (segment ? Math.max(0, halts.findIndex((h) => h.stationCode === segment.fromStation.code)) : 0),
    [halts, segment]
  );
  const destIdx = useMemo(
    () =>
      segment
        ? Math.max(boardingIdx + 1, halts.findIndex((h) => h.stationCode === segment.toStation.code))
        : Math.max(1, halts.length - 1),
    [halts, segment, boardingIdx]
  );

  useEffect(() => {
    setLiveOccupiedNumbers([]);
    setLiveRevision(null);
    if (!isLiveSyncEnabled) return;
    const unsubscribe = subscribeCoachSeatInventory(
      trainNumber,
      journeyDate,
      coachName,
      (inventory) => {
        if (inventory) {
          setLiveOccupiedNumbers(inventory.occupiedSeats);
          setLiveRevision(inventory.revision);
        } else {
          setLiveOccupiedNumbers([]);
          setLiveRevision(null);
        }
      },
      () => {
        setLiveOccupiedNumbers([]);
      }
    );
    return unsubscribe;
  }, [isLiveSyncEnabled, trainNumber, journeyDate, coachName]);

  // If another user claims a seat while we have it selected, deselect it cleanly
  useEffect(() => {
    if (liveOccupiedNumbers.length === 0) return;
    selectedSeats.forEach((sel) => {
      if (sel.coachName === coachName && liveOccupiedNumbers.includes(sel.seatNumber)) {
        onToggleSeat(sel);
        onLiveConflict?.(`${sel.coachName}-${sel.seatNumber}`);
      }
    });
  }, [liveOccupiedNumbers, coachName]);

  // Generate seats for current coach and overlay live Firestore occupancy
  const seats = useMemo(() => {
    const base = generateCoachSeats(coachClass, coachName);
    if (liveOccupiedNumbers.length === 0) return base;
    const liveSet = new Set(liveOccupiedNumbers);
    return base.map((seat) =>
      liveSet.has(seat.seatNumber) ? { ...seat, status: 'OCCUPIED' as const } : seat
    );
  }, [coachClass, coachName, liveOccupiedNumbers]);

  // Group seats by Bay/Cabin/Row
  const groupedSeats: Record<string, SeatInfo[]> = useMemo(() => {
    const groups: Record<string, SeatInfo[]> = {};
    seats.forEach((s) => {
      const bay = `${s.cabinOrBayNumber || 1}`;
      if (!groups[bay]) groups[bay] = [];
      groups[bay].push(s);
    });
    return groups;
  }, [seats]);

  const handleQuickPreset = (preset: 'LOWER' | 'WINDOW' | 'SAME_BAY') => {
    if (preset === 'LOWER') {
      const lowerSeats = seats.filter(s => (s.berthType === 'LB' || s.berthType === 'SL') && s.status === 'AVAILABLE');
      if (lowerSeats.length > 0) {
        const toPick = lowerSeats.slice(0, maxSeats);
        toPick.forEach(seat => {
          if (!selectedSeats.some(s => s.id === seat.id)) {
            onToggleSeat(seat);
          }
        });
      }
    } else if (preset === 'WINDOW') {
      const windowSeats = seats.filter(s => (s.berthType === 'WS' || s.berthType === 'SL') && s.status === 'AVAILABLE');
      if (windowSeats.length > 0) {
        const toPick = windowSeats.slice(0, maxSeats);
        toPick.forEach(seat => {
          if (!selectedSeats.some(s => s.id === seat.id)) {
            onToggleSeat(seat);
          }
        });
      }
    } else if (preset === 'SAME_BAY') {
      for (const bayId of Object.keys(groupedSeats)) {
        const baySeats = groupedSeats[Number(bayId)].filter(s => s.status === 'AVAILABLE');
        if (baySeats.length >= maxSeats) {
          baySeats.slice(0, maxSeats).forEach(seat => {
            if (!selectedSeats.some(s => s.id === seat.id)) {
              onToggleSeat(seat);
            }
          });
          break;
        }
      }
    }
  };

  const getSeatColor = (seat: SeatInfo, isSelected: boolean) => {
    if (isSelected) {
      return 'bg-[#F15A24] text-white font-bold ring-2 ring-[#F15A24] ring-offset-2 shadow-md scale-105 z-10';
    }
    if (seat.status === 'OCCUPIED') {
      return 'bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed';
    }
    if (seat.status === 'LADIES') {
      return 'bg-purple-100 text-purple-800 border border-purple-300 hover:bg-purple-200';
    }
    if (seat.status === 'SENIOR') {
      return 'bg-blue-100 text-[#005288] border border-blue-300 hover:bg-blue-200';
    }
    return 'bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 shadow-2xs hover:scale-105';
  };

  const isClassChairCar = ['CC', 'EC', '2S', 'EV'].includes(coachClass);

  return (
    <div id="modal-interactive-coach-seatmap" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#005288] text-white flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white/20 text-white font-bold text-xs">
                {coachClass} Coach Layout
              </span>
              {isTatkal && (
                <span className="px-2 py-0.5 rounded bg-[#F15A24] text-white font-bold text-xs">
                  ⚡ Tatkal Quota
                </span>
              )}
              {isLiveSyncEnabled && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 font-semibold text-[11px] flex items-center gap-1">
                  <Cloud className="w-3 h-3" />
                  <span>Live Sync{liveRevision ? ` · rev ${liveRevision}` : ''}</span>
                </span>
              )}
              <h2 className="text-lg font-bold text-white tracking-tight">Select My Favourite Seat / Berth</h2>
            </div>
            <p className="text-xs text-white/80 mt-0.5">
              {trainNumber} - {trainName} • Coach <span className="font-bold text-white">{coachName}</span> • Date {journeyDate} • Choose up to {maxSeats} seat{maxSeats > 1 ? 's' : ''}
            </p>
          </div>

          <button
            id="btn-close-seatmap"
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Boarding & Destination Route Strip */}
        {train && halts.length >= 2 && segment && (
          <div className="px-6 py-2.5 bg-blue-50/70 border-b border-blue-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#005288] shrink-0" />
                <label htmlFor="seatmap-select-origin" className="text-[11px] font-bold text-slate-600 whitespace-nowrap">
                  Boarding:
                </label>
                <select
                  id="seatmap-select-origin"
                  value={segment.fromStation.code}
                  onChange={(e) => {
                    const nextCode = e.target.value;
                    onBoardingChange?.(nextCode);
                  }}
                  className="bg-white border border-slate-300 rounded-md px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
                >
                  {halts.slice(0, Math.max(1, destIdx)).map((h) => (
                    <option key={h.stationCode} value={h.stationCode}>
                      {h.stationName} ({h.stationCode}){h.departureTime !== '--' ? ` · ${h.departureTime}` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <span aria-hidden="true" className="text-slate-400 font-bold">➔</span>

              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F15A24] shrink-0" />
                <label htmlFor="seatmap-select-dest" className="text-[11px] font-bold text-slate-600 whitespace-nowrap">
                  Destination:
                </label>
                <select
                  id="seatmap-select-dest"
                  value={segment.toStation.code}
                  onChange={(e) => {
                    const nextCode = e.target.value;
                    onDestinationChange?.(nextCode);
                  }}
                  className="bg-white border border-slate-300 rounded-md px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
                >
                  {halts.slice(boardingIdx + 1).map((h) => (
                    <option key={h.stationCode} value={h.stationCode}>
                      {h.stationName} ({h.stationCode}){h.arrivalTime !== '--' ? ` · ${h.arrivalTime}` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                {segment.distanceKm} km
                {segment.isModified ? ' · segment fare' : ''}
              </span>
            </div>

            {onChangeRoute && (
              <button
                id="seatmap-btn-change-route"
                type="button"
                onClick={onChangeRoute}
                className="text-xs font-bold text-[#005288] hover:text-[#F15A24] flex items-center gap-1 transition whitespace-nowrap shrink-0"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>Change Route</span>
              </button>
            )}
          </div>
        )}

        {/* Coach Selector & Smart Presets Bar */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Coach Switcher Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            <span className="text-slate-600 font-semibold shrink-0">Switch Coach:</span>
            {allCoachesInClass.length > 0 ? (
              allCoachesInClass.map((c) => (
                <button
                  key={c}
                  id={`btn-coach-tab-${c}`}
                  type="button"
                  onClick={() => onCoachChange(c)}
                  className={`px-3 py-1 rounded font-bold transition shrink-0 ${
                    coachName === c
                      ? 'bg-[#005288] text-white shadow-sm'
                      : 'bg-white border border-slate-300 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  Coach {c}
                </button>
              ))
            ) : (
              <button
                type="button"
                className="px-3 py-1 rounded font-bold bg-[#005288] text-white"
              >
                Coach {coachName}
              </button>
            )}
          </div>

          {/* Quick Smart Presets */}
          <div className="flex items-center gap-2">
            <span className="text-slate-500 shrink-0 hidden sm:inline font-medium">1-Tap Smart Select:</span>
            {isClassChairCar ? (
              <button
                type="button"
                onClick={() => handleQuickPreset('WINDOW')}
                className="px-2.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-medium flex items-center gap-1 transition"
              >
                <Sparkles className="w-3 h-3 text-[#F15A24]" />
                <span>Window Seats</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('LOWER')}
                  className="px-2.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-medium flex items-center gap-1 transition"
                >
                  <Sparkles className="w-3 h-3 text-[#F15A24]" />
                  <span>Lower Berths</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset('SAME_BAY')}
                  className="px-2.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-300 text-[#005288] font-medium flex items-center gap-1 transition"
                >
                  <Users className="w-3 h-3" />
                  <span>Same Bay/Cabin</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="px-6 py-2 bg-white border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block"></span>
              <span>Available</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#F15A24] inline-block"></span>
              <span className="text-slate-900 font-semibold">Your Selected</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-slate-200 border border-slate-300 inline-block"></span>
              <span>Occupied</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-purple-100 border border-purple-300 inline-block"></span>
              <span>Ladies</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-blue-100 border border-blue-300 inline-block"></span>
              <span>Senior</span>
            </span>
          </div>

          <div className="text-slate-500 flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-[#005288]" />
            <span>Click any seat to select or unselect</span>
          </div>
        </div>

        {/* Interactive Coach Blueprint Display */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-100">
          <div className="max-w-4xl mx-auto">
            
            {/* Train Coach Outer Frame Graphic */}
            <div className="relative border-2 border-slate-300 rounded-xl bg-white p-4 sm:p-6 shadow-sm">
              
              {/* Coach Doors & Train Corridor Markers */}
              <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-4 pb-2 border-b border-slate-200">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-6 bg-[#005288] rounded"></div>
                  <span>Entry Door A & Toilet</span>
                </div>
                <div className="text-center font-mono font-bold text-[#005288]">
                  INDIAN RAILWAYS • COACH [{coachName}] • {coachClass}
                </div>
                <div className="flex items-center gap-1.5">
                  <span>Entry Door B & Toilet</span>
                  <div className="w-2 h-6 bg-[#005288] rounded"></div>
                </div>
              </div>

              {/* Vistadome Glass Ceiling Graphic */}
              {coachClass === 'EV' && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
                  <span className="text-[#005288] font-bold text-xs flex items-center justify-center gap-1.5">
                    <Eye className="w-4 h-4" /> 360° Glass Panoramic Observation Coach • Rotatable Recliners
                  </span>
                </div>
              )}

              {/* 1A First Class Layout (Cabins of 4 + Coupes of 2) */}
              {coachClass === '1A' && (
                <div className="space-y-4">
                  {Object.entries(groupedSeats).map(([bayNum, baySeats]) => {
                    const isCoupe = baySeats.length === 2;
                    return (
                      <div key={bayNum} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                        <div className="flex items-center justify-between text-xs text-slate-600 font-bold mb-3 border-b border-slate-200 pb-1.5">
                          <span className="text-[#005288] font-bold">
                            {isCoupe ? `Coupe ${bayNum} (Exclusive 2-Berth Private Suite)` : `Cabin ${bayNum} (4-Berth Lockable Cabin)`}
                          </span>
                          <span className="text-[10px] text-slate-400">Sliding Door Lockable</span>
                        </div>
                        <div className={`grid ${isCoupe ? 'grid-cols-2 max-w-sm' : 'grid-cols-2 sm:grid-cols-4'} gap-3`}>
                          {baySeats.map((seat) => {
                            const isSelected = selectedSeats.some(s => s.id === seat.id);
                            return (
                              <button
                                key={seat.id}
                                id={`seat-btn-${seat.id}`}
                                type="button"
                                disabled={seat.status === 'OCCUPIED'}
                                onClick={() => onToggleSeat(seat)}
                                className={`p-3 rounded-lg flex flex-col items-center justify-center transition relative ${getSeatColor(seat, isSelected)}`}
                              >
                                <span className="text-xs font-black">{seat.seatNumber}</span>
                                <span className="text-[10px] font-bold mt-0.5">{BERTH_LABELS[seat.berthType]?.short || seat.berthType}</span>
                                <span className="text-[9px] opacity-85">{BERTH_LABELS[seat.berthType]?.label}</span>
                                {isSelected && (
                                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-[#F15A24] rounded-full flex items-center justify-center shadow-xs">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 2A / 3A / 3E / Sleeper Coach Layout */}
              {['2A', '3A', '3E', 'SL'].includes(coachClass) && (
                <div className="space-y-4">
                  {Object.entries(groupedSeats).map(([bayNum, baySeats]) => {
                    const is3E = coachClass === '3E';
                    const mainBaySeats = is3E ? baySeats.slice(0, 6) : (coachClass === '2A' ? baySeats.slice(0, 4) : baySeats.slice(0, 6));
                    const sideSeats = is3E ? baySeats.slice(6) : (coachClass === '2A' ? baySeats.slice(4) : baySeats.slice(6));

                    return (
                      <div key={bayNum} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                        <div className="flex items-center justify-between text-xs text-slate-600 font-bold mb-3 border-b border-slate-200 pb-1.5">
                          <span className="text-[#005288]">Bay #{bayNum}</span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {coachClass === '2A' ? '4 Main Berths + 2 Side' : is3E ? '6 Main Berths + 3 Side (Economy)' : '6 Main Berths + 2 Side'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          {/* Main Bay (Inside Cabin) */}
                          <div className="md:col-span-8 bg-white p-3 rounded-lg border border-slate-200">
                            <div className="text-[10px] text-slate-500 font-semibold mb-2 flex items-center gap-1">
                              <span>Main Compartment</span>
                            </div>
                            <div className={`grid ${coachClass === '2A' ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-6'} gap-2`}>
                              {mainBaySeats.map((seat) => {
                                const isSelected = selectedSeats.some(s => s.id === seat.id);
                                return (
                                  <button
                                    key={seat.id}
                                    id={`seat-btn-${seat.id}`}
                                    type="button"
                                    disabled={seat.status === 'OCCUPIED'}
                                    onClick={() => onToggleSeat(seat)}
                                    className={`py-2 px-1 rounded-lg flex flex-col items-center justify-center transition relative ${getSeatColor(seat, isSelected)}`}
                                  >
                                    <span className="text-xs font-black">{seat.seatNumber}</span>
                                    <span className="text-[10px] font-bold">{seat.berthType}</span>
                                    <span className="text-[9px] opacity-85">{BERTH_LABELS[seat.berthType]?.short}</span>
                                    {isSelected && (
                                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-[#F15A24] rounded-full flex items-center justify-center shadow-xs">
                                        <Check className="w-3 h-3" />
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Corridor Walkway Indicator */}
                          <div className="hidden md:flex md:col-span-1 justify-center">
                            <div className="text-[9px] text-slate-400 font-mono rotate-90 whitespace-nowrap">
                              ◄ AISLE ►
                            </div>
                          </div>

                          {/* Side Berths */}
                          <div className="md:col-span-3 bg-white p-3 rounded-lg border border-slate-200">
                            <div className="text-[10px] text-slate-500 font-semibold mb-2">
                              Side Berths (Window)
                            </div>
                            <div className={`grid ${is3E ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
                              {sideSeats.map((seat) => {
                                const isSelected = selectedSeats.some(s => s.id === seat.id);
                                return (
                                  <button
                                    key={seat.id}
                                    id={`seat-btn-${seat.id}`}
                                    type="button"
                                    disabled={seat.status === 'OCCUPIED'}
                                    onClick={() => onToggleSeat(seat)}
                                    className={`py-2 px-1 rounded-lg flex flex-col items-center justify-center transition relative ${getSeatColor(seat, isSelected)}`}
                                  >
                                    <span className="text-xs font-black">{seat.seatNumber}</span>
                                    <span className="text-[10px] font-bold">{seat.berthType}</span>
                                    <span className="text-[9px] opacity-85">{BERTH_LABELS[seat.berthType]?.short}</span>
                                    {isSelected && (
                                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-[#F15A24] rounded-full flex items-center justify-center shadow-xs">
                                        <Check className="w-3 h-3" />
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Chair Car / Executive / Vistadome Seating Rows */}
              {isClassChairCar && (
                <div className="space-y-2">
                  {Object.entries(groupedSeats).map(([rowNum, rowSeats]) => {
                    const is3x2 = coachClass === 'CC' || coachClass === '2S';
                    const leftSeats = is3x2 ? rowSeats.slice(0, 3) : rowSeats.slice(0, 2);
                    const rightSeats = is3x2 ? rowSeats.slice(3) : rowSeats.slice(2);

                    return (
                      <div key={rowNum} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg p-2 sm:p-3">
                        <div className="w-8 text-[11px] font-mono font-bold text-slate-400">
                          R{rowNum}
                        </div>

                        {/* Left Seats */}
                        <div className="flex items-center gap-2">
                          {leftSeats.map((seat) => {
                            const isSelected = selectedSeats.some(s => s.id === seat.id);
                            return (
                              <button
                                key={seat.id}
                                id={`seat-btn-${seat.id}`}
                                type="button"
                                disabled={seat.status === 'OCCUPIED'}
                                onClick={() => onToggleSeat(seat)}
                                className={`w-11 h-11 rounded-lg flex flex-col items-center justify-center transition relative ${getSeatColor(seat, isSelected)}`}
                              >
                                <span className="text-xs font-bold">{seat.seatNumber}</span>
                                <span className="text-[9px] uppercase font-semibold">
                                  {seat.berthType === 'WS' ? 'Win' : seat.berthType === 'AS' ? 'Ais' : 'Mid'}
                                </span>
                                {isSelected && (
                                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-white text-[#F15A24] rounded-full flex items-center justify-center shadow-xs">
                                    <Check className="w-2.5 h-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Center Aisle */}
                        <div className="px-3 text-[10px] text-slate-400 font-mono tracking-widest">
                          || AISLE ||
                        </div>

                        {/* Right Seats */}
                        <div className="flex items-center gap-2">
                          {rightSeats.map((seat) => {
                            const isSelected = selectedSeats.some(s => s.id === seat.id);
                            return (
                              <button
                                key={seat.id}
                                id={`seat-btn-${seat.id}`}
                                type="button"
                                disabled={seat.status === 'OCCUPIED'}
                                onClick={() => onToggleSeat(seat)}
                                className={`w-11 h-11 rounded-lg flex flex-col items-center justify-center transition relative ${getSeatColor(seat, isSelected)}`}
                              >
                                <span className="text-xs font-bold">{seat.seatNumber}</span>
                                <span className="text-[9px] uppercase font-semibold">
                                  {seat.berthType === 'WS' ? 'Win' : seat.berthType === 'AS' ? 'Ais' : 'Mid'}
                                </span>
                                {isSelected && (
                                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-white text-[#F15A24] rounded-full flex items-center justify-center shadow-xs">
                                    <Check className="w-2.5 h-2.5" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Rear Toilet & Guard Indicator */}
              <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-4 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-6 bg-[#005288] rounded"></div>
                  <span>Vestibule Gangway</span>
                </div>
                <div className="text-slate-400 font-mono">NEXT COACH ►</div>
                <div className="flex items-center gap-1.5">
                  <span>Vestibule Gangway</span>
                  <div className="w-2 h-6 bg-[#005288] rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Selected Berths & Proceed to Checkout Button */}
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-600 font-medium">Your Selected Berths ({selectedSeats.length}/{maxSeats}):</div>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              {selectedSeats.length > 0 ? (
                selectedSeats.map((seat) => (
                  <span
                    key={seat.id}
                    className="px-2.5 py-1 bg-blue-50 text-[#005288] border border-blue-200 rounded text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Coach {seat.coachName} • Seat {seat.seatNumber} ({BERTH_LABELS[seat.berthType]?.short})</span>
                    <button
                      type="button"
                      onClick={() => onToggleSeat(seat)}
                      className="hover:text-rose-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400 italic">No berths chosen yet. Click on any seat above to pick.</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] text-slate-500">Total Base Fare</div>
              <div className="text-lg font-bold text-[#F15A24] font-mono tabular-nums">
                ₹{(effectiveFare * Math.max(1, selectedSeats.length)).toLocaleString('en-IN')}
              </div>
            </div>

            <button
              id="btn-confirm-seats"
              type="button"
              onClick={onConfirmSelection}
              disabled={selectedSeats.length === 0}
              className="px-6 py-2.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-sm rounded-lg shadow-md transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Confirm & Fill Passengers</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
