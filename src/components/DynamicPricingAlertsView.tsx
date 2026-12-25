import React, { useState } from 'react';
import { SeatAlert, CoachClass, QuotaType } from '../types';
import { INITIAL_TRAINS } from '../data/trainsData';
import { Zap, TrendingUp, Bell, Plus, Trash2, CheckCircle2, Cloud } from 'lucide-react';

interface DynamicPricingAlertsViewProps {
  alerts: SeatAlert[];
  onAddAlert: (alert: Omit<SeatAlert, 'id' | 'createdAt' | 'isActive'>) => void;
  onRemoveAlert: (alertId: string) => void;
  onTriggerSimulatedAlert: () => void;
  onBookFromAlert?: (trainNumber: string, coachClass: CoachClass) => void;
  cloudSyncActive?: boolean;
}

export const DynamicPricingAlertsView: React.FC<DynamicPricingAlertsViewProps> = ({
  alerts,
  onAddAlert,
  onRemoveAlert,
  onTriggerSimulatedAlert,
  onBookFromAlert,
  cloudSyncActive = false
}) => {
  const [selectedTrainNo, setSelectedTrainNo] = useState<string>('22436');
  const [occupancyRate, setOccupancyRate] = useState<number>(85);
  const [newTrainNumber, setNewTrainNumber] = useState<string>('22436');
  const [newClass, setNewClass] = useState<CoachClass>('CC');
  const [newQuota, setNewQuota] = useState<QuotaType>('GN');
  const [newDate, setNewDate] = useState<string>('2026-08-27');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string>('');

  const currentTrain = INITIAL_TRAINS.find(t => t.trainNumber === selectedTrainNo) || INITIAL_TRAINS[0];

  const calculateDynamicSurge = (baseFare: number, occupancy: number) => {
    if (occupancy <= 50) return 0;
    if (occupancy <= 60) return Math.round(baseFare * 0.10);
    if (occupancy <= 70) return Math.round(baseFare * 0.20);
    if (occupancy <= 80) return Math.round(baseFare * 0.30);
    if (occupancy <= 90) return Math.round(baseFare * 0.40);
    return Math.round(baseFare * 0.50);
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const trainObj = INITIAL_TRAINS.find(t => t.trainNumber === newTrainNumber);
    if (!trainObj) return;

    onAddAlert({
      trainNumber: trainObj.trainNumber,
      trainName: trainObj.trainName,
      coachClass: newClass,
      quota: newQuota,
      journeyDate: newDate,
      fromStationCode: trainObj.fromStation.code,
      toStationCode: trainObj.toStation.code,
      thresholdSeats: 1
    });

    setShowAddForm(false);
    setSuccessMsg(`Alert successfully set for ${trainObj.trainNumber} - ${newClass}! You will receive real-time notifications.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div id="section-dynamic-pricing-alerts" className="max-w-5xl mx-auto space-y-6 animate-in fade-in">
      
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#005288]">Dynamic Pricing Engine & Real-Time Seat Alerts</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Live flexi-fare monitoring across all ticket classes with instant availability push alerts
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-simulate-seat-drop"
              type="button"
              onClick={onTriggerSimulatedAlert}
              className="px-4 py-2.5 bg-orange-50 hover:bg-orange-100 text-[#F15A24] border border-orange-200 rounded-lg text-xs font-bold transition flex items-center gap-2"
              title="Simulate a real-time vacancy cancellation or Tatkal quota release"
            >
              <Zap className="w-4 h-4 text-[#F15A24]" />
              <span>Simulate Live Seat Release</span>
            </button>

            <button
              id="btn-show-add-alert-modal"
              type="button"
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-4 py-2.5 bg-[#005288] hover:bg-[#00416d] text-white font-bold text-xs rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Set New Alert</span>
            </button>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-800 text-xs font-semibold animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Add New Alert Form Drawer */}
      {showAddForm && (
        <form onSubmit={handleCreateAlert} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 animate-in fade-in">
          <h3 className="text-sm font-bold text-[#005288]">Create Real-Time Seat Availability Alert</h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Select Train</label>
              <select
                value={newTrainNumber}
                onChange={(e) => setNewTrainNumber(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
              >
                {INITIAL_TRAINS.map(t => (
                  <option key={t.trainNumber} value={t.trainNumber}>
                    {t.trainNumber} - {t.trainName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Coach Class</label>
              <select
                value={newClass}
                onChange={(e) => setNewClass(e.target.value as CoachClass)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
              >
                <option value="1A">1A - 1st AC</option>
                <option value="2A">2A - 2 Tier AC</option>
                <option value="3A">3A - 3 Tier AC</option>
                <option value="3E">3E - 3 AC Economy</option>
                <option value="CC">CC - AC Chair Car</option>
                <option value="EC">EC - Exec Chair Car</option>
                <option value="EV">EV - Vistadome Glass</option>
                <option value="SL">SL - Sleeper Class</option>
                <option value="2S">2S - Second Sitting</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Quota</label>
              <select
                value={newQuota}
                onChange={(e) => setNewQuota(e.target.value as QuotaType)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
              >
                <option value="GN">GN - General</option>
                <option value="TQ">TQ - Tatkal</option>
                <option value="PT">PT - Premium Tatkal</option>
                <option value="LD">LD - Ladies</option>
                <option value="SS">SS - Senior Citizen</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Journey Date</label>
              <input
                type="date"
                required
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              id="btn-save-seat-alert"
              type="submit"
              className="px-5 py-2 bg-[#F15A24] text-white font-bold rounded-lg text-xs hover:bg-[#d84e1d]"
            >
              Activate Push Alert
            </button>
          </div>
        </form>
      )}

      {/* Active Alerts List */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#005288]" />
            <h3 className="text-sm font-bold text-[#005288]">Your Active Seat Availability Alerts ({alerts.length})</h3>
          </div>
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            {cloudSyncActive ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Real-time Firestore sync</span>
              </>
            ) : (
              <span>Local browser alerts (sign in to sync)</span>
            )}
          </span>
        </div>

        {alerts.length === 0 ? (
          <div className="text-center py-6 text-slate-500 text-xs">
            No active seat alerts. Click "Set New Alert" to get notified when seats become available or Tatkal quota opens.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-[#005288] flex items-center justify-between transition"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#005288] text-xs">#{alert.trainNumber}</span>
                    <span className="text-xs font-bold text-slate-900">{alert.trainName}</span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-[#005288] border border-blue-200 text-[10px] font-bold">
                      {alert.coachClass} • {alert.quota}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Route: {alert.fromStationCode} ➔ {alert.toStationCode} • Date: <span className="text-slate-800 font-mono">{alert.journeyDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {onBookFromAlert && (
                    <button
                      type="button"
                      onClick={() => onBookFromAlert(alert.trainNumber, alert.coachClass)}
                      className="px-2.5 py-1 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-[11px] rounded transition"
                    >
                      Book Now
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onRemoveAlert(alert.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 transition"
                    title="Delete Alert"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dynamic Flexi-Fare Matrix Explorer */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-bold text-[#005288]">Dynamic Pricing Simulator (All Ticket Classes)</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Simulate occupancy surges to see real-time flexi-fare adjustments across classes
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-600 font-semibold">Select Train:</span>
            <select
              value={selectedTrainNo}
              onChange={(e) => setSelectedTrainNo(e.target.value)}
              className="bg-slate-50 border border-slate-300 text-slate-900 text-xs font-bold rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#005288]"
            >
              {INITIAL_TRAINS.map(t => (
                <option key={t.trainNumber} value={t.trainNumber}>
                  {t.trainNumber} - {t.trainName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Occupancy Rate Slider */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-700 font-bold">Simulated Train Occupancy / Demand Rate:</span>
            <span className="font-mono text-sm font-bold text-[#F15A24]">{occupancyRate}% Full</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={occupancyRate}
            onChange={(e) => setOccupancyRate(parseInt(e.target.value))}
            className="w-full accent-[#005288] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>10% (Base Fare)</span>
            <span>50% (Normal)</span>
            <span>70% (+20% Surge)</span>
            <span>90%+ (+50% Max Cap)</span>
          </div>
        </div>

        {/* Dynamic Class Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentTrain.classes.map((cls) => {
            const dynamicSurge = calculateDynamicSurge(cls.baseFare, occupancyRate);
            const calculatedTotal = cls.baseFare + dynamicSurge;

            return (
              <div
                key={cls.coachClass}
                className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-slate-900">{cls.coachClass} - {cls.className}</span>
                    <span className="text-base font-mono font-bold text-[#005288]">
                      ₹{calculatedTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600 mt-2">
                    <div className="flex justify-between">
                      <span>Base Fare:</span>
                      <span className="font-mono text-slate-800">₹{cls.baseFare}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dynamic Surge:</span>
                      <span className={`font-mono font-bold ${dynamicSurge > 0 ? 'text-[#F15A24]' : 'text-emerald-700'}`}>
                        {dynamicSurge > 0 ? `+₹${dynamicSurge}` : '₹0 (Zero Surge)'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tatkal Quota Fare:</span>
                      <span className="font-mono text-slate-700">₹{cls.tatkalFare || Math.round(cls.baseFare * 1.3)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-200 text-[10px] text-slate-500 flex items-center justify-between">
                  <span>Capacity: {cls.totalSeatsInClass || cls.seatsCount || 72} seats</span>
                  <span className="text-emerald-700 font-bold">{cls.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
