import React, { useState, useMemo } from 'react';
import { Train, CoachClass, QuotaType, SeatInfo, Passenger, SavedMasterPassenger } from '../types';
import { BERTH_LABELS } from '../data/trainsData';
import { getOrderedTrainHalts, computeRouteSegment, RouteSegmentDetails } from '../utils/segmentRoute';
import { Plus, Trash2, Zap, ArrowLeft, ArrowRight, AlertCircle, MapPin, ArrowLeftRight } from 'lucide-react';

interface PassengerDetailsFormProps {
  train: Train;
  coachClass: CoachClass;
  quota: QuotaType;
  selectedSeats: SeatInfo[];
  savedMasterPassengers: SavedMasterPassenger[];
  onBack: () => void;
  onProceedToPayment: (
    passengers: Passenger[],
    insuranceOpted: boolean,
    autoUpgrade: boolean,
    bookOnlyIfConfirm: boolean,
    totalAmount: number,
    segment?: RouteSegmentDetails
  ) => void;
  baseFare: number;
  boardingCode?: string;
  destinationCode?: string;
  onBoardingChange?: (code: string) => void;
  onDestinationChange?: (code: string) => void;
  onChangeRoute?: () => void;
}

export const PassengerDetailsForm: React.FC<PassengerDetailsFormProps> = ({
  train,
  coachClass,
  quota,
  selectedSeats,
  savedMasterPassengers,
  onBack,
  onProceedToPayment,
  baseFare,
  boardingCode,
  destinationCode,
  onBoardingChange,
  onDestinationChange,
  onChangeRoute
}) => {
  const halts = useMemo(() => getOrderedTrainHalts(train), [train]);
  const segment = useMemo(
    () => computeRouteSegment(train, baseFare, boardingCode, destinationCode),
    [train, baseFare, boardingCode, destinationCode]
  );
  const boardingIdx = Math.max(0, halts.findIndex((h) => h.stationCode === segment.fromStation.code));
  const destIdx = Math.max(
    boardingIdx + 1,
    halts.findIndex((h) => h.stationCode === segment.toStation.code)
  );
  // Initialize passengers based on selected seats or default 1 passenger
  const initialCount = Math.max(1, selectedSeats.length);
  const [passengers, setPassengers] = useState<Passenger[]>(() => {
    return Array.from({ length: initialCount }).map((_, idx) => {
      const seat = selectedSeats[idx];
      const master = savedMasterPassengers[idx];
      return {
        id: `pass_${Date.now()}_${idx}`,
        fullName: master ? master.fullName : '',
        age: master ? master.age : 30,
        gender: master ? master.gender : 'MALE',
        berthPreference: seat ? seat.berthType : (master ? master.berthPreference : 'LB'),
        foodPreference: master ? master.foodPreference : 'VEG',
        allocatedCoach: seat ? seat.coachName : `${coachClass}1`,
        allocatedSeat: seat ? seat.seatNumber : undefined,
        allocatedBerth: seat ? seat.berthType : undefined,
        bookingStatus: 'CNF',
        currentStatus: seat ? `CNF / ${seat.coachName}-${seat.seatNumber} / ${BERTH_LABELS[seat.berthType]?.short}` : 'CNF'
      };
    });
  });

  const [insuranceOpted, setInsuranceOpted] = useState<boolean>(true);
  const [autoUpgrade, setAutoUpgrade] = useState<boolean>(true);
  const [bookOnlyIfConfirm, setBookOnlyIfConfirm] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const addPassenger = () => {
    if (passengers.length >= 6) {
      setErrorMsg('Maximum 6 passengers allowed per booking (Max 4 for Tatkal).');
      return;
    }
    const idx = passengers.length;
    const seat = selectedSeats[idx];
    setPassengers([
      ...passengers,
      {
        id: `pass_${Date.now()}_${idx}`,
        fullName: '',
        age: 28,
        gender: 'MALE',
        berthPreference: seat ? seat.berthType : 'NONE',
        foodPreference: 'VEG',
        allocatedCoach: seat ? seat.coachName : `${coachClass}1`,
        allocatedSeat: seat ? seat.seatNumber : undefined,
        allocatedBerth: seat ? seat.berthType : undefined,
        bookingStatus: 'CNF',
        currentStatus: 'CNF'
      }
    ]);
  };

  const removePassenger = (id: string) => {
    if (passengers.length <= 1) return;
    setPassengers(passengers.filter(p => p.id !== id));
  };

  const updatePassenger = (id: string, field: keyof Passenger, value: any) => {
    setPassengers(passengers.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const selectMasterPassenger = (targetIndex: number, master: SavedMasterPassenger) => {
    setPassengers(passengers.map((p, idx) => {
      if (idx === targetIndex) {
        return {
          ...p,
          fullName: master.fullName,
          age: master.age,
          gender: master.gender,
          berthPreference: p.allocatedBerth || master.berthPreference,
          foodPreference: master.foodPreference
        };
      }
      return p;
    }));
  };

  // Fare calculations (uses segment-adjusted fare when boarding/destination changed)
  const effectiveBaseFare = segment.segmentFare;
  const totalBaseFare = effectiveBaseFare * passengers.length;
  const convenienceFee = 17.70;
  const travelInsuranceFee = insuranceOpted ? passengers.length * 0.45 : 0;
  const gstAmount = ['1A', '2A', '3A', '3E', 'CC', 'EC', 'EV'].includes(coachClass) ? Math.round(totalBaseFare * 0.05) : 0;
  const totalPayable = totalBaseFare + convenienceFee + travelInsuranceFee + gstAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    for (let i = 0; i < passengers.length; i++) {
      if (!passengers[i].fullName.trim()) {
        setErrorMsg(`Please enter Full Name for Passenger #${i + 1}`);
        return;
      }
      if (!passengers[i].age || passengers[i].age < 1 || passengers[i].age > 120) {
        setErrorMsg(`Please enter a valid age for Passenger #${i + 1}`);
        return;
      }
    }

    onProceedToPayment(passengers, insuranceOpted, autoUpgrade, bookOnlyIfConfirm, totalPayable, segment);
  };

  return (
    <div id="section-passenger-details" className="max-w-4xl mx-auto space-y-6">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-slate-500 hover:text-[#005288] flex items-center gap-1.5 mb-2 transition font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Train Selection / Seat Map</span>
          </button>
          <h2 className="text-xl font-bold text-[#005288]">Passenger Details & Fast Checkout</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {train.trainNumber} - {train.trainName} • Class <span className="text-[#F15A24] font-bold">{coachClass}</span> • Quota <span className="text-slate-800 font-bold">{quota}</span>
          </p>
        </div>

        {selectedSeats.length > 0 && (
          <div className="hidden sm:block text-right bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
            <div className="text-[11px] text-slate-500 font-medium">Pre-Selected Berths:</div>
            <div className="text-xs font-bold text-[#005288]">
              {selectedSeats.map(s => `${s.coachName}-${s.seatNumber} (${BERTH_LABELS[s.berthType]?.short})`).join(', ')}
            </div>
          </div>
        )}
      </div>

      {/* Editable Boarding (Origin) & Destination Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          <div>
            <label htmlFor="checkout-select-origin" className="flex items-center gap-1 text-[11px] font-bold text-slate-600 uppercase mb-1">
              <MapPin className="w-3 h-3 text-[#005288]" />
              <span>Boarding Station (Origin)</span>
            </label>
            <select
              id="checkout-select-origin"
              value={segment.fromStation.code}
              onChange={(e) => onBoardingChange?.(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
            >
              {halts.slice(0, Math.max(1, destIdx)).map((h) => (
                <option key={h.stationCode} value={h.stationCode}>
                  {h.stationName} ({h.stationCode}){h.departureTime !== '--' ? ` · Dep ${h.departureTime}` : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="checkout-select-dest" className="flex items-center gap-1 text-[11px] font-bold text-slate-600 uppercase mb-1">
              <MapPin className="w-3 h-3 text-[#F15A24]" />
              <span>Destination Station</span>
            </label>
            <select
              id="checkout-select-dest"
              value={segment.toStation.code}
              onChange={(e) => onDestinationChange?.(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
            >
              {halts.slice(boardingIdx + 1).map((h) => (
                <option key={h.stationCode} value={h.stationCode}>
                  {h.stationName} ({h.stationCode}){h.arrivalTime !== '--' ? ` · Arr ${h.arrivalTime}` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 text-xs shrink-0 pb-1">
          <span className="text-slate-500 font-mono tabular-nums">
            {segment.departureTime} ➔ {segment.arrivalTime} · {segment.distanceKm} km
          </span>
          {onChangeRoute && (
            <button
              id="checkout-btn-change-route"
              type="button"
              onClick={onChangeRoute}
              className="text-xs font-bold text-[#005288] hover:text-[#F15A24] flex items-center gap-1 transition whitespace-nowrap shrink-0"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Change Route</span>
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-center gap-3 text-rose-700 text-xs font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 1-Click Master Passenger List Bar */}
      {savedMasterPassengers.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#F15A24]" />
              <span className="text-xs font-bold text-[#005288] uppercase tracking-wider">Fast 1-Click Fill from Master List (Tatkal Speed)</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Click to auto-fill passenger</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {savedMasterPassengers.map((mp) => (
              <button
                key={mp.id}
                type="button"
                onClick={() => {
                  const emptyIdx = passengers.findIndex(p => !p.fullName.trim());
                  const targetIdx = emptyIdx >= 0 ? emptyIdx : 0;
                  selectMasterPassenger(targetIdx, mp);
                }}
                className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition flex items-center gap-2 hover:border-[#005288]"
              >
                <div className="w-4 h-4 rounded-full bg-blue-100 text-[#005288] text-[10px] font-bold flex items-center justify-center">
                  +
                </div>
                <span>{mp.fullName} ({mp.age}y, {mp.gender})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Passenger Cards */}
        <div className="space-y-4">
          {passengers.map((passenger, index) => {
            const allocatedSeat = selectedSeats[index];

            return (
              <div
                key={passenger.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm relative"
              >
                <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#005288] text-white font-bold text-xs flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-sm font-bold text-slate-800">Passenger #{index + 1}</span>
                    {allocatedSeat && (
                      <span className="text-[11px] px-2 py-0.5 rounded bg-blue-50 text-[#005288] font-bold border border-blue-200">
                        Assigned Seat: Coach {allocatedSeat.coachName} • Seat {allocatedSeat.seatNumber} ({BERTH_LABELS[allocatedSeat.berthType]?.short})
                      </span>
                    )}
                  </div>

                  {passengers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePassenger(passenger.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 transition"
                      title="Remove Passenger"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  
                  {/* Full Name */}
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Full Name (As per Govt. ID)
                    </label>
                    <input
                      type="text"
                      required
                      value={passenger.fullName}
                      onChange={(e) => updatePassenger(passenger.id, 'fullName', e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
                    />
                  </div>

                  {/* Age */}
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={120}
                      value={passenger.age || ''}
                      onChange={(e) => updatePassenger(passenger.id, 'age', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288] font-mono"
                    />
                  </div>

                  {/* Gender */}
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Gender
                    </label>
                    <select
                      value={passenger.gender}
                      onChange={(e) => updatePassenger(passenger.id, 'gender', e.target.value)}
                      className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
                    >
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="TRANSGENDER">Transgender</option>
                    </select>
                  </div>

                  {/* Berth Preference */}
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Berth Preference
                    </label>
                    <select
                      value={passenger.berthPreference}
                      onChange={(e) => updatePassenger(passenger.id, 'berthPreference', e.target.value)}
                      className="w-full px-2 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#005288]"
                    >
                      <option value="NONE">No Preference</option>
                      <option value="LB">Lower Berth (LB)</option>
                      <option value="MB">Middle Berth (MB)</option>
                      <option value="UB">Upper Berth (UB)</option>
                      <option value="SL">Side Lower (SL)</option>
                      <option value="SU">Side Upper (SU)</option>
                      <option value="WS">Window Seat (WS)</option>
                    </select>
                  </div>
                </div>

                {/* Food Preference */}
                {train.pantryAvailable && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Meal / Catering Preference:</span>
                    <div className="flex items-center gap-2">
                      {['VEG', 'NON_VEG', 'NO_FOOD'].map((food) => (
                        <label
                          key={food}
                          className={`px-2.5 py-1 rounded-md border text-[11px] font-bold cursor-pointer transition ${
                            passenger.foodPreference === food
                              ? 'bg-blue-50 text-[#005288] border-[#005288]'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`food_${passenger.id}`}
                            value={food}
                            checked={passenger.foodPreference === food}
                            onChange={() => updatePassenger(passenger.id, 'foodPreference', food)}
                            className="hidden"
                          />
                          <span>{food === 'VEG' ? '🥗 Veg Meal' : food === 'NON_VEG' ? '🍗 Non-Veg Meal' : '❌ No Food'}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={addPassenger}
            className="w-full py-3 bg-white hover:bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:text-[#005288] transition flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Another Passenger (Max 6)</span>
          </button>
        </div>

        {/* Additional IRCTC Booking Preferences */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Booking Preferences & Concessions</h3>

          <label className="flex items-start gap-3 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoUpgrade}
              onChange={(e) => setAutoUpgrade(e.target.checked)}
              className="mt-0.5 rounded accent-[#005288] w-4 h-4"
            />
            <div>
              <span className="font-bold text-slate-900">Consider for Free Auto-Upgradation</span>
              <p className="text-[11px] text-slate-500">If seats in higher AC class (e.g. 3A ➔ 2A ➔ 1A) remain vacant at chart preparation, IRCTC will upgrade you at ₹0 extra fee.</p>
            </div>
          </label>

          <label className="flex items-start gap-3 text-xs text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={bookOnlyIfConfirm}
              onChange={(e) => setBookOnlyIfConfirm(e.target.checked)}
              className="mt-0.5 rounded accent-[#005288] w-4 h-4"
            />
            <div>
              <span className="font-bold text-slate-900">Book only if Confirm Berths are allotted</span>
              <p className="text-[11px] text-slate-500">Do not issue RAC or Waitlisted ticket if full confirmation is unavailable.</p>
            </div>
          </label>

          <label className="flex items-start gap-3 text-xs text-slate-700 cursor-pointer select-none pt-2 border-t border-slate-100">
            <input
              type="checkbox"
              checked={insuranceOpted}
              onChange={(e) => setInsuranceOpted(e.target.checked)}
              className="mt-0.5 rounded accent-[#005288] w-4 h-4"
            />
            <div>
              <span className="font-bold text-slate-900">Travel Insurance (₹0.45 / person)</span>
              <p className="text-[11px] text-emerald-700 font-medium">Covers accidental hospitalization & death up to ₹10,00,000 via SBI General / Liberty General Insurance.</p>
            </div>
          </label>
        </div>

        {/* Fare Summary Breakdown & Proceed to Pay Button */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">Transparent Fare Summary</h3>
          
          <div className="space-y-1.5 text-xs text-slate-600 border-b border-slate-100 pb-3">
            <div className="flex justify-between">
              <span>Base Fare & Dynamic Surge ({passengers.length} Passenger{passengers.length > 1 ? 's' : ''}):</span>
              <span className="font-mono font-bold text-slate-900">₹{totalBaseFare.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>IRCTC Convenience Fee (incl. GST):</span>
              <span className="font-mono">₹{convenienceFee.toFixed(2)}</span>
            </div>
            {insuranceOpted && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Travel Insurance Fee:</span>
                <span className="font-mono">₹{travelInsuranceFee.toFixed(2)}</span>
              </div>
            )}
            {gstAmount > 0 && (
              <div className="flex justify-between text-slate-500">
                <span>GST (5% on AC Classes):</span>
                <span className="font-mono">₹{gstAmount.toFixed(2)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-3">
            <div>
              <span className="text-[11px] text-slate-500 uppercase font-semibold">Total Payable Amount:</span>
              <div className="text-2xl font-bold text-[#F15A24] font-mono">₹{totalPayable.toFixed(2)}</div>
            </div>

            <button
              id="btn-proceed-payment"
              type="submit"
              className="px-8 py-3 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-sm rounded-lg shadow-md transition flex items-center gap-2"
            >
              <span>PROCEED TO SECURE PAYMENT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
