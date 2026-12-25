import React, { useState } from 'react';
import { Train, CoachClass, QuotaType, Station } from '../types';
import { Clock, Utensils, Star, ChevronDown, ChevronUp, Bell, Armchair, TrendingUp, ArrowLeftRight } from 'lucide-react';
import { StationPickerInput } from './StationPickerInput';

interface TrainListProps {
  trains: Train[];
  selectedQuota: QuotaType;
  selectedClassFilter: CoachClass | 'ALL';
  onOpenSeatMap: (train: Train, coachClass: CoachClass, fare: number) => void;
  onQuickBook: (train: Train, coachClass: CoachClass, fare: number) => void;
  onSetSeatAlert: (train: Train, coachClass: CoachClass) => void;
  journeyDate: string;
  fromStation?: Station;
  toStation?: Station;
  onFromStationChange?: (station: Station) => void;
  onToStationChange?: (station: Station) => void;
  onSwapStations?: () => void;
}

export const TrainList: React.FC<TrainListProps> = ({
  trains,
  selectedQuota,
  selectedClassFilter,
  onOpenSeatMap,
  onQuickBook,
  onSetSeatAlert,
  journeyDate,
  fromStation,
  toStation,
  onFromStationChange,
  onToStationChange,
  onSwapStations
}) => {
  const [expandedHaltsTrain, setExpandedHaltsTrain] = useState<string | null>(null);

  const toggleHalts = (trainNumber: string) => {
    setExpandedHaltsTrain(expandedHaltsTrain === trainNumber ? null : trainNumber);
  };

  const isTatkalQuota = selectedQuota === 'TQ' || selectedQuota === 'PT';

  const renderInlineRouteBar = () => {
    if (!fromStation || !toStation || !onFromStationChange || !onToStationChange) return null;
    return (
      <div
        id="trainlist-inline-route-bar"
        className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1 min-w-0">
          <div className="flex-1 min-w-[200px]">
            <StationPickerInput
              id="trainlist-input-from"
              role="FROM"
              compact
              station={fromStation}
              onSelectStation={onFromStationChange}
              placeholder="Change origin station..."
            />
          </div>

          <button
            id="trainlist-btn-swap"
            type="button"
            onClick={() => {
              if (onSwapStations) {
                onSwapStations();
              } else {
                const temp = fromStation;
                onFromStationChange(toStation);
                onToStationChange(temp);
              }
            }}
            title="Swap Origin and Destination"
            aria-label="Swap Origin and Destination"
            className="self-center w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-[#F15A24] flex items-center justify-center transition shrink-0"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex-1 min-w-[200px]">
            <StationPickerInput
              id="trainlist-input-to"
              role="TO"
              compact
              station={toStation}
              onSelectStation={onToStationChange}
              placeholder="Change destination station..."
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 shrink-0 px-1">
          <span className="font-semibold font-mono tabular-nums text-[#005288]">
            {trains.length} train{trains.length === 1 ? '' : 's'}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-mono tabular-nums">{journeyDate}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="flex items-center gap-1 text-[#005288] font-medium whitespace-nowrap">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Dynamic pricing active</span>
          </span>
        </div>
      </div>
    );
  };

  if (trains.length === 0) {
    return (
      <div className="space-y-4 mt-6">
        {renderInlineRouteBar()}
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-500 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Clock className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-slate-800 mb-1">No Direct Trains Found for this Route</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Change Origin or Destination above, select another date, or broaden your coach class filter.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="section-train-list" className="space-y-4 mt-6">
      {renderInlineRouteBar() || (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600">
          <span className="font-semibold">
            Showing <span className="text-[#005288] font-bold font-mono tabular-nums">{trains.length}</span> Direct Trains on {journeyDate}
          </span>
          <span className="flex items-center gap-1.5 text-[#005288] font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Dynamic pricing active</span>
          </span>
        </div>
      )}

      {trains.map((train) => {
        const filteredClasses = selectedClassFilter === 'ALL'
          ? train.classes
          : train.classes.filter(c => c.coachClass === selectedClassFilter);

        const isHaltsExpanded = expandedHaltsTrain === train.trainNumber;

        return (
          <div
            key={train.trainNumber}
            id={`train-card-${train.trainNumber}`}
            className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md transition duration-200 relative overflow-hidden"
          >
            {/* Top Bar: Train Name, Train Number, Badges, Pantry */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-blue-50 text-[#005288] font-mono font-black text-xs border border-blue-200">
                    #{train.trainNumber}
                  </span>
                  <h3 className="text-lg font-bold text-[#005288] tracking-tight">{train.trainName}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                    train.type === 'VANDE_BHARAT'
                      ? 'bg-blue-100 text-blue-800'
                      : train.type === 'RAJDHANI'
                      ? 'bg-amber-100 text-amber-800'
                      : train.type === 'SHATABDI'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {train.type.replace('_', ' ')}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                  <span>Runs On:</span>
                  <div className="flex items-center gap-1">
                    {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => {
                      const runs = train.runningDays.includes(day);
                      return (
                        <span
                          key={day}
                          className={`text-[10px] font-bold px-1 rounded ${
                            runs ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-slate-300'
                          }`}
                        >
                          {day.slice(0, 1)}
                        </span>
                      );
                    })}
                  </div>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-amber-600 font-medium">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{train.onTimeRating} On-Time Rating</span>
                  </span>
                  {train.pantryAvailable && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-600">
                        <Utensils className="w-3 h-3 text-[#F15A24]" />
                        <span>Pantry / E-Catering</span>
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* View Route Halts Toggle */}
              <button
                type="button"
                onClick={() => toggleHalts(train.trainNumber)}
                className="text-xs text-slate-600 hover:text-slate-900 px-3 py-1 rounded-md bg-slate-50 border border-slate-200 hover:bg-slate-100 transition flex items-center gap-1.5 font-medium"
              >
                <span>{train.halts.length} Station Halts</span>
                {isHaltsExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Middle Bar: Departure, Duration, Arrival */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 items-center border-b border-slate-100">
              
              {/* Origin Station */}
              <div>
                <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight">{train.departureTime}</div>
                <div className="text-xs font-bold text-slate-700 mt-0.5">{train.fromStation.name}</div>
                <div className="text-[11px] text-slate-500 font-mono">Platform {train.halts[0]?.platform || '1'}</div>
              </div>

              {/* Duration & Progress track */}
              <div className="flex flex-col items-center justify-center">
                <div className="text-xs text-slate-500 font-semibold mb-1 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#F15A24]" />
                  <span>{train.duration}</span>
                  <span className="text-[10px] text-slate-400">({train.distanceKm} km)</span>
                </div>
                <div className="w-full max-w-xs flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#005288]"></div>
                  <div className="flex-1 h-0.5 bg-slate-200 relative">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] bg-slate-100 px-1 text-slate-600 border border-slate-200 rounded font-medium">
                      Direct
                    </div>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F15A24]"></div>
                </div>
              </div>

              {/* Destination Station */}
              <div className="md:text-right">
                <div className="text-2xl font-bold text-slate-900 font-mono tracking-tight">{train.arrivalTime}</div>
                <div className="text-xs font-bold text-slate-700 mt-0.5">{train.toStation.name}</div>
                <div className="text-[11px] text-slate-500 font-mono">Platform {train.halts[train.halts.length - 1]?.platform || '2'}</div>
              </div>
            </div>

            {/* Station Halts Expander Timeline */}
            {isHaltsExpanded && (
              <div className="py-3 border-b border-slate-100 bg-slate-50 -mx-6 px-6 my-2 animate-in fade-in">
                <div className="text-xs font-bold text-slate-800 mb-2">Complete Station Halts & Route Timetable:</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {train.halts.map((halt) => (
                    <div key={halt.stationCode} className="p-2.5 bg-white rounded-lg border border-slate-200 shadow-2xs">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#005288]">
                        <span>{halt.stationCode}</span>
                        <span className="text-slate-400 font-normal">Day {halt.dayNumber} • Pf {halt.platform}</span>
                      </div>
                      <div className="text-xs text-slate-800 font-semibold mt-0.5 truncate">{halt.stationName}</div>
                      <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                        <span>Arr: {halt.arrivalTime}</span>
                        <span>Dep: {halt.departureTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Coach Class Cards Grid */}
            <div className="mt-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2.5 flex items-center justify-between">
                <span>Select Coach Class & Real-Time Dynamic Fare:</span>
                <span className="text-[10px] text-slate-400 font-medium">Quota: {selectedQuota}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {filteredClasses.map((cls) => {
                  const fareToCharge = isTatkalQuota && cls.tatkalFare ? cls.tatkalFare : cls.currentFare;
                  const isAvailable = cls.status === 'AVAILABLE';
                  const isRac = cls.status === 'RAC';

                  return (
                    <div
                      key={cls.coachClass}
                      id={`class-card-${train.trainNumber}-${cls.coachClass}`}
                      className="bg-slate-50 border border-slate-200 hover:border-[#005288] rounded-lg p-3 transition flex flex-col justify-between group shadow-2xs hover:shadow-xs"
                    >
                      <div>
                        {/* Class Code & Dynamic Fare */}
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-slate-900 group-hover:text-[#005288] transition">
                            {cls.coachClass} - {cls.className}
                          </span>
                          <span className="font-mono font-bold text-sm text-slate-900">
                            ₹{fareToCharge.toLocaleString('en-IN')}
                          </span>
                        </div>

                        {/* Dynamic Pricing Surge Badge */}
                        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-2">
                          {cls.dynamicSurge > 0 ? (
                            <span className="text-[#F15A24] font-semibold flex items-center gap-0.5">
                              <TrendingUp className="w-2.5 h-2.5" />
                              <span>Dynamic Surge +₹{cls.dynamicSurge}</span>
                            </span>
                          ) : (
                            <span className="text-emerald-700 font-medium">Standard Base Fare</span>
                          )}
                          <span className="text-slate-400">{cls.lastUpdated}</span>
                        </div>

                        {/* Availability Status Badge */}
                        <div className="mb-3">
                          {isAvailable ? (
                            <div className="px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs flex items-center justify-between">
                              <span>AVAILABLE - {cls.seatsCount}</span>
                              <span className="text-[10px] bg-emerald-100 px-1.5 py-0.5 rounded font-mono">100% CNF</span>
                            </div>
                          ) : isRac ? (
                            <div className="px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-amber-800 font-bold text-xs flex items-center justify-between">
                              <span>RAC - {cls.seatsCount}</span>
                              <span className="text-[10px] bg-amber-100 px-1.5 py-0.5 rounded font-mono">
                                {cls.confirmationProbability || 90}% Chance
                              </span>
                            </div>
                          ) : (
                            <div className="px-2.5 py-1 rounded bg-rose-50 border border-rose-200 text-rose-800 font-bold text-xs flex items-center justify-between">
                              <span>WL - {cls.seatsCount}</span>
                              <span className="text-[10px] bg-rose-100 px-1.5 py-0.5 rounded font-mono">
                                {cls.confirmationProbability || 75}% Chance
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons for this class */}
                      <div className="space-y-1.5 pt-2 border-t border-slate-200">
                        {/* Interactive Coach Seat Map Trigger */}
                        <button
                          id={`btn-seatmap-${train.trainNumber}-${cls.coachClass}`}
                          type="button"
                          onClick={() => onOpenSeatMap(train, cls.coachClass, fareToCharge)}
                          className="w-full py-1.5 bg-[#005288] hover:bg-[#00416d] text-white rounded text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-2xs"
                        >
                          <Armchair className="w-3.5 h-3.5" />
                          <span>Select Favourite Seat</span>
                        </button>

                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            id={`btn-quickbook-${train.trainNumber}-${cls.coachClass}`}
                            type="button"
                            onClick={() => onQuickBook(train, cls.coachClass, fareToCharge)}
                            className="py-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-[11px] font-bold rounded transition text-center"
                          >
                            Quick Book
                          </button>

                          <button
                            id={`btn-alert-${train.trainNumber}-${cls.coachClass}`}
                            type="button"
                            onClick={() => onSetSeatAlert(train, cls.coachClass)}
                            className="py-1 bg-white hover:bg-slate-100 border border-slate-300 text-[#F15A24] text-[11px] font-bold rounded transition flex items-center justify-center gap-1"
                            title="Set dynamic availability alert"
                          >
                            <Bell className="w-3 h-3" />
                            <span>Set Alert</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
