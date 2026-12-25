import React, { useState } from 'react';
import { Station, QuotaType, CoachClass, Train as TrainType } from '../types';
import { QUOTA_LABELS, INITIAL_TRAINS } from '../data/trainsData';
import {
  getAllStationsList,
  saveCustomStation,
  INDIAN_STATES_AND_UTS,
  resolveOrCreateIndianStation
} from '../data/allIndianStations';
import { saveCustomStationInCloud } from '../firebase';
import {
  ArrowLeftRight,
  Calendar,
  Search,
  Zap,
  PlusCircle,
  CheckCircle2,
  X,
  Compass,
  Train,
  Navigation
} from 'lucide-react';
import { AiJourneyPlannerWidget } from './AiJourneyPlannerWidget';
import { StationPickerInput } from './StationPickerInput';

interface TicketSearchProps {
  fromStation: Station;
  toStation: Station;
  onFromStationChange: (station: Station) => void;
  onToStationChange: (station: Station) => void;
  onSwapStations?: () => void;
  onSelectRoute?: (from: Station, to: Station) => void;
  journeyDate: string;
  onJourneyDateChange: (date: string) => void;
  selectedQuota: QuotaType;
  onQuotaChange: (quota: QuotaType) => void;
  selectedClass: CoachClass | 'ALL';
  onClassChange: (c: CoachClass | 'ALL') => void;
  availableOnly: boolean;
  onToggleAvailableOnly: () => void;
  onSearchTrains: () => void;
  availableTrains?: TrainType[];
  onApplyAiPlanAndOpenSeatMap?: (
    originStation: Station,
    destStation: Station,
    quota: QuotaType,
    trainNumber: string,
    coachClass: CoachClass,
    estimatedFare: number
  ) => void;
  onTrackLiveTrain?: (trainNumber: string) => void;
}

const POPULAR_STATES = INDIAN_STATES_AND_UTS;

export const TicketSearch: React.FC<TicketSearchProps> = ({
  fromStation,
  toStation,
  onFromStationChange,
  onToStationChange,
  onSwapStations,
  onSelectRoute,
  journeyDate,
  onJourneyDateChange,
  selectedQuota,
  onQuotaChange,
  selectedClass,
  onClassChange,
  availableOnly,
  onToggleAvailableOnly,
  onSearchTrains,
  availableTrains = [],
  onApplyAiPlanAndOpenSeatMap,
  onTrackLiveTrain
}) => {
  // All Stations Directory Modal State
  const [showDirectoryModal, setShowDirectoryModal] = useState<boolean>(false);
  const [directoryTarget, setDirectoryTarget] = useState<'FROM' | 'TO'>('FROM');
  const [directorySearch, setDirectorySearch] = useState<string>('');
  const [directorySelectedState, setDirectorySelectedState] = useState<string>('All States');

  // All India Trains Explorer Modal State
  const [showAllTrainsModal, setShowAllTrainsModal] = useState<boolean>(false);
  const [trainExplorerQuery, setTrainExplorerQuery] = useState<string>('');
  const [trainExplorerCategory, setTrainExplorerCategory] = useState<string>('ALL');

  // Add Custom Station Modal State
  const [showAddStationModal, setShowAddStationModal] = useState<boolean>(false);
  const [addStationTarget, setAddStationTarget] = useState<'FROM' | 'TO'>('FROM');
  const [newCode, setNewCode] = useState<string>('');
  const [newName, setNewName] = useState<string>('');
  const [newCity, setNewCity] = useState<string>('');
  const [newState, setNewState] = useState<string>('Maharashtra');
  const [newPlatforms, setNewPlatforms] = useState<number>(4);
  const [addStationError, setAddStationError] = useState<string>('');
  const [addSuccessMessage, setAddSuccessMessage] = useState<string>('');

  const [, setStationsVersion] = useState<number>(0);

  const swapStations = () => {
    if (onSwapStations) {
      onSwapStations();
      return;
    }
    const temp = fromStation;
    onFromStationChange(toStation);
    onToStationChange(temp);
  };

  // Filtered stations for full directory modal
  const directoryStations = getAllStationsList().filter(s => {
    const matchesState = directorySelectedState === 'All States' || s.state.toLowerCase().includes(directorySelectedState.toLowerCase());
    const q = directorySearch.trim().toLowerCase();
    const matchesQuery = !q ||
      s.code.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.state.toLowerCase().includes(q);
    return matchesState && matchesQuery;
  });

  // Date helpers
  const getFormattedOffsetDate = (offsetDays: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
  };

  const handleQuickRoute = (fromCode: string, toCode: string) => {
    const all = getAllStationsList();
    const f = all.find(s => s.code.toUpperCase() === fromCode.toUpperCase());
    const t = all.find(s => s.code.toUpperCase() === toCode.toUpperCase());
    if (f && t && onSelectRoute) {
      onSelectRoute(f, t);
      return;
    }
    if (f) onFromStationChange(f);
    if (t) onToStationChange(t);
  };

  // Add Custom Station Handler
  const handleSaveCustomStation = (e: React.FormEvent) => {
    e.preventDefault();
    setAddStationError('');

    if (!newCode.trim() || !newName.trim() || !newCity.trim()) {
      setAddStationError('Please fill in station code, full name, and city.');
      return;
    }

    const cleanCode = newCode.trim().toUpperCase();
    if (cleanCode.length < 2 || cleanCode.length > 7) {
      setAddStationError('Station code should be between 2 and 7 characters (e.g. NDLS, BSB, PNBE)');
      return;
    }

    const customStn: Station = {
      code: cleanCode,
      name: newName.trim(),
      city: newCity.trim(),
      state: newState,
      platforms: Number(newPlatforms) || 2
    };

    saveCustomStation(customStn);
    saveCustomStationInCloud(customStn).catch(() => {});
    setStationsVersion(v => v + 1);

    if (addStationTarget === 'FROM') {
      onFromStationChange(customStn);
    } else {
      onToStationChange(customStn);
    }

    setAddSuccessMessage(`Station "${customStn.name} (${customStn.code})" added successfully!`);
    setTimeout(() => {
      setShowAddStationModal(false);
      setAddSuccessMessage('');
      setNewCode('');
      setNewName('');
      setNewCity('');
    }, 1200);
  };

  const openAddModal = (target: 'FROM' | 'TO', initialQuery = '') => {
    setAddStationTarget(target);
    if (initialQuery.trim()) {
      setNewCode(initialQuery.trim().slice(0, 4).toUpperCase().replace(/[^A-Z]/g, ''));
      setNewName(initialQuery.trim());
    }
    setAddStationError('');
    setAddSuccessMessage('');
    setShowAddStationModal(true);
  };

  const openDirectoryModal = (target: 'FROM' | 'TO') => {
    setDirectoryTarget(target);
    setDirectorySearch('');
    setShowDirectoryModal(true);
  };

  return (
    <div id="section-ticket-search" className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm relative">
      
      {/* Top Banner with Quota Tabs and Station Counts */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-[#005288] tracking-tight flex items-center gap-2">
              <span>Book Train Tickets & Select Seats</span>
            </h2>
            <span className="text-[11px] px-2.5 py-0.5 rounded bg-blue-50 text-[#005288] font-mono font-bold border border-blue-200">
              {getAllStationsList().length}+ Indian Stations · All 28 States & 8 UTs
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Search any railway station or train moving across India · Dynamic fares & real-time Tatkal seat availability
          </p>
        </div>

        {/* Action buttons: All India Trains Explorer, Station Directory & Add Custom */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-open-all-india-trains"
            type="button"
            onClick={() => setShowAllTrainsModal(true)}
            className="text-xs font-bold text-white bg-[#005288] hover:bg-[#003d66] px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
          >
            <Train className="w-3.5 h-3.5 text-amber-300" />
            <span>All India Trains ({INITIAL_TRAINS.length}+ Corridors)</span>
          </button>

          <button
            id="btn-open-station-directory"
            type="button"
            onClick={() => openDirectoryModal('FROM')}
            className="text-xs font-bold text-[#005288] bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Compass className="w-3.5 h-3.5 text-[#005288]" />
            <span>All India Station Directory</span>
          </button>

          <button
            id="btn-open-add-station"
            type="button"
            onClick={() => openAddModal('FROM')}
            className="text-xs font-bold text-[#F15A24] bg-orange-50 hover:bg-orange-100 border border-orange-200 px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#F15A24]" />
            <span>+ Add Custom Station</span>
          </button>
        </div>
      </div>

      {/* Quota Selector Pills */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-lg border border-slate-200 overflow-x-auto mb-5">
        <span className="text-[11px] font-bold text-slate-500 uppercase px-2 shrink-0">Booking Quota:</span>
        {(Object.keys(QUOTA_LABELS) as QuotaType[]).map((quotaKey) => {
          const isSelected = selectedQuota === quotaKey;
          const isTatkal = quotaKey === 'TQ' || quotaKey === 'PT';
          return (
            <button
              key={quotaKey}
              id={`quota-btn-${quotaKey}`}
              type="button"
              onClick={() => onQuotaChange(quotaKey)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition whitespace-nowrap flex items-center gap-1 shrink-0 ${
                isSelected
                  ? (isTatkal ? 'bg-[#F15A24] text-white shadow-xs' : 'bg-[#005288] text-white shadow-xs')
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              {isTatkal && <Zap className="w-3 h-3 fill-current" />}
              <span>{quotaKey} - {QUOTA_LABELS[quotaKey].name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Main Search Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 relative items-center">
        
        {/* From Station */}
        <div className="md:col-span-4 relative">
          <StationPickerInput
            id="input-from-station"
            label="From Station (Origin)"
            role="FROM"
            station={fromStation}
            onSelectStation={onFromStationChange}
            onOpenDirectory={() => openDirectoryModal('FROM')}
            onOpenAddCustom={(q) => openAddModal('FROM', q)}
            showHeaderAddButton
          />
        </div>

        {/* Swap Button */}
        <div className="md:col-span-1 flex justify-center -my-2 md:my-0 md:pt-5">
          <button
            id="btn-swap-stations"
            type="button"
            onClick={swapStations}
            title="Swap Origin & Destination"
            aria-label="Swap Origin and Destination"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-[#F15A24] flex items-center justify-center transition shadow-xs hover:scale-105 active:scale-95"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        {/* To Station */}
        <div className="md:col-span-4 relative">
          <StationPickerInput
            id="input-to-station"
            label="To Station (Destination)"
            role="TO"
            station={toStation}
            onSelectStation={onToStationChange}
            onOpenDirectory={() => openDirectoryModal('TO')}
            onOpenAddCustom={(q) => openAddModal('TO', q)}
            showHeaderAddButton
          />
        </div>

        {/* Date of Journey */}
        <div className="md:col-span-3">
          <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
            Journey Date
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Calendar className="w-4 h-4" />
            </div>
            <input
              id="input-journey-date"
              type="date"
              value={journeyDate}
              onChange={(e) => onJourneyDateChange(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288] focus:border-transparent transition"
            />
          </div>
        </div>
      </div>

      {/* Date Shortcuts & Filter Preferences */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Quick Date Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 font-semibold">Quick Date:</span>
          <button
            type="button"
            onClick={() => onJourneyDateChange(getFormattedOffsetDate(0))}
            className={`px-2.5 py-1 rounded border transition ${
              journeyDate === getFormattedOffsetDate(0)
                ? 'bg-blue-50 text-[#005288] border-[#005288] font-bold'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            Today
          </button>

          <button
            type="button"
            onClick={() => onJourneyDateChange(getFormattedOffsetDate(1))}
            className={`px-2.5 py-1 rounded border transition ${
              journeyDate === getFormattedOffsetDate(1)
                ? 'bg-blue-50 text-[#005288] border-[#005288] font-bold'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            Tomorrow (Tatkal Day)
          </button>

          <button
            type="button"
            onClick={() => onJourneyDateChange(getFormattedOffsetDate(3))}
            className={`px-2.5 py-1 rounded border transition ${
              journeyDate === getFormattedOffsetDate(3)
                ? 'bg-blue-50 text-[#005288] border-[#005288] font-bold'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            This Weekend
          </button>
        </div>

        {/* Class Filter & Available Seats Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-medium">Coach Class:</span>
            <select
              id="select-coach-class-filter"
              value={selectedClass}
              onChange={(e) => onClassChange(e.target.value as CoachClass | 'ALL')}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#005288] font-semibold"
            >
              <option value="ALL">All Classes (All Coaches)</option>
              <option value="1A">1A - 1st Class AC</option>
              <option value="2A">2A - 2 Tier AC</option>
              <option value="3A">3A - 3 Tier AC</option>
              <option value="3E">3E - 3 AC Economy</option>
              <option value="CC">CC - AC Chair Car</option>
              <option value="EC">EC - Exec. Chair Car</option>
              <option value="EV">EV - Vistadome Glass Coach</option>
              <option value="SL">SL - Sleeper Class</option>
              <option value="2S">2S - Second Sitting</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-slate-700 cursor-pointer select-none bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300">
            <input
              id="chk-available-only"
              type="checkbox"
              checked={availableOnly}
              onChange={onToggleAvailableOnly}
              className="rounded accent-[#005288] w-3.5 h-3.5"
            />
            <span className="text-xs font-semibold">Available Berths Only</span>
          </label>
        </div>
      </div>

      {/* Popular Routes Quick Chips */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 text-[11px] font-medium">Popular Quick Routes:</span>
        <button
          type="button"
          onClick={() => handleQuickRoute('NDLS', 'BSB')}
          className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] transition font-medium"
        >
          Delhi ➔ Varanasi (Vande Bharat)
        </button>
        <button
          type="button"
          onClick={() => handleQuickRoute('NDLS', 'MMCT')}
          className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] transition font-medium"
        >
          Delhi ➔ Mumbai (Tejas Rajdhani)
        </button>
        <button
          type="button"
          onClick={() => handleQuickRoute('PNBE', 'NDLS')}
          className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] transition font-medium"
        >
          Patna ➔ Delhi (Rajdhani)
        </button>
        <button
          type="button"
          onClick={() => handleQuickRoute('SBC', 'MAS')}
          className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] transition font-medium"
        >
          Bengaluru ➔ Chennai (Vande Bharat)
        </button>
        <button
          type="button"
          onClick={() => handleQuickRoute('CSMT', 'MAO')}
          className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] transition font-medium"
        >
          Mumbai ➔ Goa (Vistadome)
        </button>
        <button
          type="button"
          onClick={() => handleQuickRoute('HWH', 'PURI')}
          className="px-2.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] transition font-medium"
        >
          Howrah ➔ Puri (Vande Bharat)
        </button>
      </div>

      {/* Big Search Button */}
      <div className="mt-5">
        <button
          id="btn-search-trains"
          type="button"
          onClick={onSearchTrains}
          className="w-full py-3 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-sm rounded-lg shadow-md transition flex items-center justify-center gap-2 tracking-wide"
        >
          <Search className="w-5 h-5 text-white" />
          <span>FIND TRAINS & CHECK DYNAMIC FARES</span>
        </button>
      </div>

      {/* Embedded AI Smart Journey Planner */}
      {onApplyAiPlanAndOpenSeatMap && (
        <AiJourneyPlannerWidget
          fromStation={fromStation}
          toStation={toStation}
          journeyDate={journeyDate}
          selectedQuota={selectedQuota}
          availableTrains={availableTrains}
          onApplyRouteAndOpenSeatMap={onApplyAiPlanAndOpenSeatMap}
        />
      )}

      {/* MODAL 1: All Indian Railway Stations Directory Modal */}
      {showDirectoryModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            
            {/* Header */}
            <div className="p-4 bg-[#005288] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Compass className="w-5 h-5" />
                <div>
                  <h3 className="text-base font-bold">All Indian Railway Stations Directory</h3>
                  <p className="text-xs text-blue-100">
                    Selecting for: <span className="font-bold underline">{directoryTarget === 'FROM' ? 'Origin (From Station)' : 'Destination (To Station)'}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowDirectoryModal(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search and State Filters */}
            <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  value={directorySearch}
                  onChange={(e) => setDirectorySearch(e.target.value)}
                  placeholder="Search across all Indian stations by code, city, name, or state..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#005288]"
                  autoFocus
                />
              </div>

              {/* State Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                {POPULAR_STATES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setDirectorySelectedState(st)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                      directorySelectedState === st
                        ? 'bg-[#005288] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Station List Grid */}
            <div className="flex-1 p-4 overflow-y-auto max-h-[55vh] grid grid-cols-1 sm:grid-cols-2 gap-2">
              {directoryStations.map((station) => (
                <div
                  key={station.code}
                  className="p-3 bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 rounded-xl transition flex items-center justify-between group"
                >
                  <div className="flex-1 mr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs bg-blue-50 text-[#005288] border border-blue-200 px-2 py-0.5 rounded">
                        {station.code}
                      </span>
                      <span className="font-bold text-xs text-slate-800 truncate">{station.name}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {station.city}, <span className="font-medium text-slate-600">{station.state}</span>
                      {station.platforms ? ` • ${station.platforms} PF` : ''}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (directoryTarget === 'FROM') {
                          onFromStationChange(station);
                        } else {
                          onToStationChange(station);
                        }
                        setShowDirectoryModal(false);
                      }}
                      className="px-2.5 py-1.5 bg-[#005288] hover:bg-[#003d66] text-white text-[10px] font-bold rounded-lg transition"
                    >
                      Select
                    </button>
                  </div>
                </div>
              ))}

              {directoryStations.length === 0 && (
                <div className="col-span-2 p-8 text-center text-xs text-slate-500 space-y-3">
                  <p className="font-bold text-slate-700">
                    Instant Pan-India Station Resolver for "{directorySearch}"
                  </p>
                  <p className="text-slate-500">
                    Select this Indian town/halt immediately or customize its station details:
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const resolved = resolveOrCreateIndianStation(
                          directorySearch,
                          directorySelectedState === 'All States' ? 'India (All-Zone PRS)' : directorySelectedState
                        );
                        saveCustomStation(resolved);
                        saveCustomStationInCloud(resolved).catch(() => {});
                        setStationsVersion(v => v + 1);
                        if (directoryTarget === 'FROM') {
                          onFromStationChange(resolved);
                        } else {
                          onToStationChange(resolved);
                        }
                        setShowDirectoryModal(false);
                      }}
                      className="px-4 py-2 bg-[#005288] text-white rounded-lg font-bold text-xs hover:bg-[#003d66] transition"
                    >
                      Instant Select "{directorySearch.toUpperCase()}"
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowDirectoryModal(false);
                        setNewName(directorySearch);
                        openAddModal(directoryTarget);
                      }}
                      className="px-4 py-2 bg-[#F15A24] text-white rounded-lg font-bold text-xs hover:bg-[#d84e1d] transition"
                    >
                      + Customize Station Details
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Showing {directoryStations.length} stations across India</span>
              <button
                type="button"
                onClick={() => {
                  setShowDirectoryModal(false);
                  openAddModal(directoryTarget);
                }}
                className="text-[#F15A24] font-bold hover:underline flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+ Add a station not listed here</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Add Custom Station Modal */}
      {showAddStationModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            
            {/* Header */}
            <div className="p-4 bg-[#005288] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-orange-300" />
                <h3 className="text-base font-bold">Add Any Indian Railway Station</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddStationModal(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveCustomStation} className="p-5 space-y-4">
              <p className="text-xs text-slate-600">
                Enter details for any railway station, junction, terminal, or rural halt in India. It will be immediately available in your station search.
              </p>

              {addStationError && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs font-semibold">
                  {addStationError}
                </div>
              )}

              {addSuccessMessage && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{addSuccessMessage}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  IRCTC Station Code (e.g. NDLS, PNBE, KYN, GKP)
                </label>
                <input
                  type="text"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                  maxLength={7}
                  placeholder="e.g. BJU, BSB, VZM"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-bold uppercase focus:outline-none focus:ring-2 focus:ring-[#005288]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Station Name
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Barauni Junction, Kalyan Jn"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#005288]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / District
                  </label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="e.g. Begusarai, Thane"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#005288]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    State / UT
                  </label>
                  <select
                    value={newState}
                    onChange={(e) => setNewState(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#005288]"
                  >
                    {POPULAR_STATES.filter(s => s !== 'All States').map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Number of Platforms (Approx.)
                </label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={newPlatforms}
                  onChange={(e) => setNewPlatforms(parseInt(e.target.value) || 2)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#005288]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddStationModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#F15A24] hover:bg-[#d84e1d] text-white text-xs font-bold rounded-lg shadow-sm transition flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Save & Select Station</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: All India Trains Explorer (Pan-India Live Catalog) */}
      {showAllTrainsModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="p-4 bg-[#005288] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Train className="w-5 h-5 text-amber-300" />
                <div>
                  <h3 className="text-base font-bold">All India Trains Explorer — Pan-India Railway Network</h3>
                  <p className="text-xs text-blue-100">
                    Browse iconic Vande Bharat, Rajdhani, Vivek Express (4,189 km), Himsagar, Coromandel, Gitanjali & Amrit Bharat trains across India
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAllTrainsModal(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Category Filter */}
            <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  value={trainExplorerQuery}
                  onChange={(e) => setTrainExplorerQuery(e.target.value)}
                  placeholder="Search trains by number (e.g. 22504, 12424, 22436), name, origin, destination, or intermediate halt..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#005288]"
                  autoFocus
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { id: 'ALL', label: 'All Trains' },
                  { id: 'VANDE_BHARAT', label: 'Vande Bharat' },
                  { id: 'RAJDHANI', label: 'Rajdhani' },
                  { id: 'SUPERFAST', label: 'Superfast' },
                  { id: 'MAIL_EXPRESS', label: 'Mail / Express / Amrit Bharat' },
                  { id: 'SHATABDI', label: 'Shatabdi / Vistadome' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setTrainExplorerCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                      trainExplorerCategory === cat.id
                        ? 'bg-[#005288] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Train Cards List */}
            <div className="flex-1 p-4 overflow-y-auto max-h-[58vh] space-y-2.5">
              {INITIAL_TRAINS.filter(t => {
                const matchesCat = trainExplorerCategory === 'ALL' || t.type === trainExplorerCategory;
                const q = trainExplorerQuery.trim().toLowerCase();
                if (!q) return matchesCat;
                return (
                  matchesCat &&
                  (t.trainNumber.toLowerCase().includes(q) ||
                    t.trainName.toLowerCase().includes(q) ||
                    t.fromStation.code.toLowerCase().includes(q) ||
                    t.fromStation.city.toLowerCase().includes(q) ||
                    t.fromStation.state.toLowerCase().includes(q) ||
                    t.toStation.code.toLowerCase().includes(q) ||
                    t.toStation.city.toLowerCase().includes(q) ||
                    t.toStation.state.toLowerCase().includes(q) ||
                    t.halts.some(
                      h => h.stationCode.toLowerCase().includes(q) || h.stationName.toLowerCase().includes(q)
                    ))
                );
              }).map(tr => (
                <div
                  key={tr.trainNumber}
                  className="p-3.5 bg-white border border-slate-200 hover:border-blue-300 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono tabular-nums font-bold text-xs bg-blue-50 text-[#005288] border border-blue-200 px-2 py-0.5 rounded">
                        #{tr.trainNumber}
                      </span>
                      <span className="font-bold text-sm text-slate-900">{tr.trainName}</span>
                      <span className="text-[10px] font-bold uppercase text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {tr.type.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 font-medium">
                      <span className="font-bold text-slate-800">{tr.fromStation.name} ({tr.fromStation.code})</span>
                      {' ➔ '}
                      <span className="font-bold text-slate-800">{tr.toStation.name} ({tr.toStation.code})</span>
                      <span className="text-slate-400 font-mono tabular-nums ml-2">
                        · {tr.departureTime} – {tr.arrivalTime} ({tr.duration}) · {tr.distanceKm} km
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Major Halts: {tr.halts.map(h => h.stationCode).join(' → ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {onTrackLiveTrain && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowAllTrainsModal(false);
                          onTrackLiveTrain(tr.trainNumber);
                        }}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition flex items-center gap-1 whitespace-nowrap shrink-0"
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#005288]" />
                        <span>Live GPS</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setShowAllTrainsModal(false);
                        if (onApplyAiPlanAndOpenSeatMap) {
                          const topCls = tr.classes[0];
                          onApplyAiPlanAndOpenSeatMap(
                            tr.fromStation,
                            tr.toStation,
                            selectedQuota,
                            tr.trainNumber,
                            topCls?.coachClass || '3A',
                            topCls?.currentFare || 1500
                          );
                        } else {
                          onFromStationChange(tr.fromStation);
                          onToStationChange(tr.toStation);
                        }
                      }}
                      className="px-3.5 py-1.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white text-xs font-bold rounded-lg transition whitespace-nowrap shrink-0"
                    >
                      Book & Select Seats
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>All Indian Railway Zones Integrated (NR, WR, ER, SR, CR, SCR, SER, NFR, ECR, ECoR, KR, SWR, NWR)</span>
              <button
                type="button"
                onClick={() => setShowAllTrainsModal(false)}
                className="font-bold text-[#005288] hover:underline"
              >
                Close Explorer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
