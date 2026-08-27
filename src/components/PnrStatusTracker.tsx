import React, { useState } from 'react';
import { PnrStatusResponse, BookedTicket } from '../types';
import { Search, RefreshCw } from 'lucide-react';

interface PnrStatusTrackerProps {
  offlineTickets: BookedTicket[];
}

export const PnrStatusTracker: React.FC<PnrStatusTrackerProps> = ({ offlineTickets }) => {
  const [pnrInput, setPnrInput] = useState<string>('8492019482');
  const [pnrData, setPnrData] = useState<PnrStatusResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSearchPnr = (targetPnr?: string) => {
    const pnr = (targetPnr || pnrInput).trim();
    if (!pnr || pnr.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit Indian Railways PNR number');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);

    // Simulate PNR server lookup
    setTimeout(() => {
      setIsLoading(false);
      setPnrData({
        pnrNumber: pnr,
        trainNumber: '22436',
        trainName: 'Vande Bharat Express',
        journeyDate: '2026-08-27',
        fromStation: { code: 'NDLS', name: 'New Delhi', city: 'Delhi', state: 'Delhi' },
        toStation: { code: 'BSB', name: 'Varanasi Jn', city: 'Varanasi', state: 'Uttar Pradesh' },
        coachClass: 'CC',
        quota: 'GN',
        bookingDate: '2026-08-25',
        chartStatus: 'CHART_PREPARED',
        passengers: [
          {
            passengerIndex: 1,
            bookingStatus: 'WL 4',
            currentStatus: 'CNF',
            coach: 'C4',
            berth: '24',
            berthType: 'WS (Window Seat)',
            confirmationProbability: 100
          },
          {
            passengerIndex: 2,
            bookingStatus: 'WL 5',
            currentStatus: 'CNF',
            coach: 'C4',
            berth: '25',
            berthType: 'MS (Middle Seat)',
            confirmationProbability: 100
          }
        ],
        platformNumber: '16',
        coachPosition: 'Engine ➔ C1 ➔ C2 ➔ C3 ➔ [C4] ➔ C5 ➔ E1 ➔ Guard'
      });
    }, 600);
  };

  return (
    <div id="section-pnr-status-tracker" className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
      
      {/* PNR Search Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#005288]">Check PNR Status & Confirmation Probability</h2>
            <p className="text-xs text-slate-500">
              Get real-time chart preparation updates, coach berth assignments, and platform locator
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              id="input-pnr-number"
              type="text"
              maxLength={10}
              value={pnrInput}
              onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 10-digit PNR (e.g. 8492019482)"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-base font-bold text-slate-900 font-mono placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005288]"
            />
          </div>

          <button
            id="btn-get-pnr-status"
            type="button"
            onClick={() => handleSearchPnr()}
            disabled={isLoading || pnrInput.length !== 10}
            className="px-8 py-3 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-sm rounded-lg shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Checking IRCTC PRS...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>GET PNR STATUS</span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 text-xs text-rose-600 font-semibold">{errorMsg}</div>
        )}

        {/* Quick Recent/Offline PNR chips */}
        {offlineTickets.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium">Quick Check from My Saved Tickets:</span>
            {offlineTickets.map(t => (
              <button
                key={t.pnrNumber}
                type="button"
                onClick={() => {
                  setPnrInput(t.pnrNumber);
                  handleSearchPnr(t.pnrNumber);
                }}
                className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100 text-[#005288] border border-slate-200 rounded font-mono text-xs font-bold transition"
              >
                PNR {t.pnrNumber} ({t.trainNumber})
              </button>
            ))}
          </div>
        )}
      </div>

      {pnrData && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm space-y-6 animate-in fade-in">
          
          {/* Status Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-bold uppercase">PNR:</span>
                <span className="text-xl font-mono font-bold text-[#005288]">{pnrData.pnrNumber}</span>
                <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">
                  {pnrData.chartStatus === 'CHART_PREPARED' ? 'Chart Prepared' : 'Chart Not Prepared'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Train: <strong className="text-slate-800">{pnrData.trainNumber} - {pnrData.trainName}</strong> • Class: <strong className="text-[#F15A24]">{pnrData.coachClass}</strong> • Quota: <strong className="text-slate-800">{pnrData.quota}</strong>
              </p>
            </div>

            <div className="text-right">
              <div className="text-[11px] text-slate-500">Journey Date:</div>
              <div className="text-sm font-bold text-slate-900 font-mono">{pnrData.journeyDate}</div>
              <div className="text-[11px] text-[#005288] font-bold">Platform No. {pnrData.platformNumber}</div>
            </div>
          </div>

          {/* Station Route Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs">
            <div>
              <div className="text-slate-500 text-[10px] uppercase font-bold">Boarding Station</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">
                {typeof pnrData.fromStation === 'object' 
                  ? `${pnrData.fromStation.name} (${pnrData.fromStation.code})` 
                  : pnrData.fromStation}
              </div>
            </div>
            <div className="md:text-right">
              <div className="text-slate-500 text-[10px] uppercase font-bold">Destination Station</div>
              <div className="text-sm font-bold text-slate-900 mt-0.5">
                {typeof pnrData.toStation === 'object' 
                  ? `${pnrData.toStation.name} (${pnrData.toStation.code})` 
                  : pnrData.toStation}
              </div>
            </div>
          </div>

          {/* Passenger Status Table */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center justify-between">
              <span>Passenger Allocation Breakdown</span>
              <span className="text-emerald-700 font-mono text-[11px] font-bold">100% Confirmed Allocation</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold">
                  <tr>
                    <th className="p-3 rounded-l">Passenger</th>
                    <th className="p-3">Booking Status</th>
                    <th className="p-3">Current Status</th>
                    <th className="p-3">Coach</th>
                    <th className="p-3">Berth / Seat</th>
                    <th className="p-3 rounded-r">Berth Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold">
                  {pnrData.passengers.map((p, idx) => (
                    <tr key={p.passengerIndex ?? p.passengerNumber ?? idx} className="hover:bg-slate-50">
                      <td className="p-3 text-slate-900 font-bold">Passenger #{p.passengerIndex ?? p.passengerNumber ?? idx + 1}</td>
                      <td className="p-3 font-mono text-slate-500">{p.bookingStatus}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold font-mono">
                          {p.currentStatus}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-bold text-[#005288]">{p.coach}</td>
                      <td className="p-3 font-mono font-bold text-[#F15A24] text-sm">{p.berth}</td>
                      <td className="p-3 text-slate-600">{p.berthType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Coach Position Diagram */}
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Coach Sequence on Platform:
            </div>
            <div className="font-mono text-xs text-[#005288] font-bold text-center py-2 overflow-x-auto bg-white rounded border border-slate-200">
              {pnrData.coachPosition}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
