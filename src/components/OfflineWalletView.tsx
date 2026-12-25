import React, { useState } from 'react';
import { BookedTicket } from '../types';
import { BERTH_LABELS } from '../data/trainsData';
import { WifiOff, PhoneCall, QrCode, Train, Trash2, Bell, Cloud, Wallet } from 'lucide-react';

interface OfflineWalletViewProps {
  offlineTickets: BookedTicket[];
  onRemoveOfflineTicket: (ticketId: string) => void;
  onViewTicket: (ticket: BookedTicket) => void;
  isOfflineMode: boolean;
  onToggleOfflineMode: () => void;
  cloudSyncActive?: boolean;
  walletBalance?: number;
  onTopUpWallet?: (amountInr: number) => void;
}

export const OfflineWalletView: React.FC<OfflineWalletViewProps> = ({
  offlineTickets,
  onRemoveOfflineTicket,
  onViewTicket,
  isOfflineMode,
  onToggleOfflineMode,
  cloudSyncActive = false,
  walletBalance,
  onTopUpWallet
}) => {
  const [alarmMsg, setAlarmMsg] = useState<string>('');

  const handleSetStationAlarm = (stationName: string) => {
    setAlarmMsg(`🚨 Wake-up vibration alarm scheduled 30 mins before reaching ${stationName}!`);
    setTimeout(() => setAlarmMsg(''), 4000);
  };

  return (
    <div id="section-offline-wallet" className="max-w-5xl mx-auto space-y-6 animate-in fade-in">
      
      {/* Top Banner with Offline Mode Switch */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center">
                <WifiOff className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#005288]">Offline Travel Wallet & Digital Boarding Passes</h2>
              {cloudSyncActive && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                  <Cloud className="w-3 h-3" />
                  <span>Firestore Live</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Store full ERS tickets, encrypted TTE QR codes, and seat details offline for zero-network journeys
            </p>
            {walletBalance !== undefined && onTopUpWallet && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg">
                  <Wallet className="w-3.5 h-3.5 text-[#005288]" />
                  <span>e-Wallet Balance:</span>
                  <span className="font-mono font-bold text-[#F15A24]">₹{walletBalance.toFixed(2)}</span>
                </span>
                <button
                  id="btn-wallet-topup-1000"
                  type="button"
                  onClick={() => onTopUpWallet(1000)}
                  className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-[#005288] border border-blue-200 rounded-lg font-bold transition"
                >
                  + Add ₹1,000
                </button>
              </div>
            )}
          </div>

          {/* Test Offline Mode Simulation Button */}
          <button
            id="btn-simulate-offline-mode"
            type="button"
            onClick={onToggleOfflineMode}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold transition flex items-center gap-2 ${
              isOfflineMode
                ? 'bg-[#F15A24] text-white font-bold shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300'
            }`}
          >
            <WifiOff className="w-4 h-4" />
            <span>{isOfflineMode ? 'Exit Offline Mode (Simulated)' : 'Simulate Offline Flight Mode'}</span>
          </button>
        </div>
      </div>

      {isOfflineMode && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-3 text-amber-900 text-xs font-semibold animate-in fade-in">
          <WifiOff className="w-5 h-5 shrink-0 text-amber-600" />
          <div>
            <strong className="block text-slate-900">Offline Mode Active</strong>
            All boarding passes, seat layouts, and emergency helpline numbers below are served directly from device local storage with zero internet connection required.
          </div>
        </div>
      )}

      {alarmMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-semibold animate-in fade-in">
          {alarmMsg}
        </div>
      )}

      {/* List of Offline Tickets */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-[#005288] px-1">
          Your Saved Offline Trips ({offlineTickets.length})
        </h3>

        {offlineTickets.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-500 text-xs shadow-sm">
            No tickets saved in offline wallet yet. When booking or viewing any ticket, click "Save for Offline Access" to keep it accessible without network.
          </div>
        ) : (
          offlineTickets.map((ticket) => (
            <div
              key={ticket.pnrNumber}
              id={`offline-ticket-${ticket.pnrNumber}`}
              className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm hover:border-[#005288] transition space-y-4"
            >
              {/* Ticket Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#005288] text-white font-bold flex items-center justify-center">
                    <Train className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-slate-900">{ticket.trainNumber} - {ticket.trainName}</h4>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                        CNF Confirmed
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5">
                      PNR: <strong className="text-[#005288] font-bold">{ticket.pnrNumber}</strong> • Class: <strong className="text-[#F15A24]">{ticket.coachClass}</strong> • Quota: {ticket.quota}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onViewTicket(ticket)}
                    className="px-3.5 py-1.5 bg-[#005288] hover:bg-[#00416d] text-white rounded-lg text-xs font-bold transition"
                  >
                    View ERS Slip
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveOfflineTicket(ticket.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 transition"
                    title="Remove from offline wallet"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Journey Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Departure</div>
                  <div className="font-bold text-slate-900 text-sm">{ticket.fromStation.name} ({ticket.fromStation.code})</div>
                  <div className="text-slate-500 font-mono">{ticket.journeyDate} • {ticket.departureTime} (Platform {ticket.platformNumber})</div>
                </div>

                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Destination</div>
                  <div className="font-bold text-slate-900 text-sm">{ticket.toStation.name} ({ticket.toStation.code})</div>
                  <div className="text-slate-500 font-mono">{ticket.arrivalTime} ({ticket.duration})</div>
                </div>

                {/* QR Code preview */}
                <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <div className="w-12 h-12 bg-white p-1 rounded border border-slate-200 shrink-0 flex items-center justify-center">
                    <QrCode className="w-10 h-10 text-slate-900" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-900">Offline TTE QR</div>
                    <div className="text-[10px] text-slate-500">Scannable without internet</div>
                  </div>
                </div>
              </div>

              {/* Passengers & Assigned Berths */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <div className="text-[10px] text-slate-500 uppercase font-bold mb-2">Allocated Seats / Berths:</div>
                <div className="flex flex-wrap gap-2">
                  {ticket.passengers.map((p, idx) => (
                    <span
                      key={p.id}
                      className="px-3 py-1 bg-white rounded-md border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2"
                    >
                      <span className="w-4 h-4 rounded-full bg-blue-50 text-[#005288] text-[10px] font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span>{p.fullName}</span>
                      <span className="text-[#005288] font-mono font-bold">
                        Coach {p.allocatedCoach} - Seat {p.allocatedSeat} ({p.allocatedBerth ? BERTH_LABELS[p.allocatedBerth]?.short : 'LB'})
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              {/* In-Trip Utilities */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleSetStationAlarm(ticket.toStation.name)}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg border border-slate-200 transition flex items-center gap-1.5"
                >
                  <Bell className="w-3.5 h-3.5 text-[#F15A24]" />
                  <span>Set Wake-up Station Alarm</span>
                </button>

                <div className="text-slate-500 text-[11px] font-mono">
                  Coach Position: {ticket.coachPosition}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Emergency Helpline Numbers (24x7 Offline Access) */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <PhoneCall className="w-5 h-5 text-[#005288]" />
          <h3 className="text-sm font-bold text-[#005288]">Indian Railways 24x7 Emergency Helplines (Dial without Internet)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-slate-600 font-semibold">Rail Madad All-in-One Helpline</div>
            <div className="text-lg font-bold text-[#005288] font-mono mt-0.5">139</div>
            <div className="text-[10px] text-slate-500 mt-1">Medical, Catering, PNR, Cleanliness</div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-slate-600 font-semibold">RPF Security / Women Helpline</div>
            <div className="text-lg font-bold text-[#F15A24] font-mono mt-0.5">182</div>
            <div className="text-[10px] text-slate-500 mt-1">Railway Police & Security Emergency</div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-slate-600 font-semibold">National Emergency Ambulance</div>
            <div className="text-lg font-bold text-emerald-700 font-mono mt-0.5">112</div>
            <div className="text-[10px] text-slate-500 mt-1">Police / Fire / Medical Emergency</div>
          </div>
        </div>
      </div>
    </div>
  );
};
