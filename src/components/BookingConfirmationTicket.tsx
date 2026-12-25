import React, { useState } from 'react';
import { BookedTicket } from '../types';
import { BERTH_LABELS } from '../data/trainsData';
import { CheckCircle2, Printer, Share2, MapPin, QrCode, WifiOff, BookmarkCheck, ArrowRight, Train, ShieldCheck } from 'lucide-react';

interface BookingConfirmationTicketProps {
  ticket: BookedTicket;
  onSaveOffline: () => void;
  onGoToLiveTrack: () => void;
  onGoToHome: () => void;
}

export const BookingConfirmationTicket: React.FC<BookingConfirmationTicketProps> = ({
  ticket,
  onSaveOffline,
  onGoToLiveTrack,
  onGoToHome
}) => {
  const [savedOfflineState, setSavedOfflineState] = useState<boolean>(Boolean(ticket.isSavedOffline));
  const [copiedMsg, setCopiedMsg] = useState<string>('');

  const legacyTicket = ticket as BookedTicket & { totalFare?: number };
  const resolvedPaymentTime =
    ticket.payment?.paymentTime ||
    (ticket.bookingTimestamp ? new Date(ticket.bookingTimestamp).toLocaleString('en-IN') : ticket.journeyDate);
  const resolvedTotalPaid = Number(ticket.payment?.totalPaid ?? legacyTicket.totalFare ?? 0);
  const resolvedTransactionId = ticket.transactionId || ticket.payment?.transactionId || 'TXN_IRCTC_CONFIRMED';

  const handleSaveOfflineClick = () => {
    onSaveOffline();
    setSavedOfflineState(true);
    setCopiedMsg('Ticket saved to Offline Travel Wallet! Available with 0 network.');
    setTimeout(() => setCopiedMsg(''), 4000);
  };

  const handleShareWhatsApp = () => {
    const text = `🚆 IRCTC Booked Ticket: Train ${ticket.trainNumber} (${ticket.trainName}), PNR: ${ticket.pnrNumber}, Journey: ${ticket.fromStation.code} to ${ticket.toStation.code} on ${ticket.journeyDate}. Status: CNF.`;
    navigator.clipboard?.writeText(text);
    setCopiedMsg('Ticket details copied to clipboard to share!');
    setTimeout(() => setCopiedMsg(''), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="view-booking-confirmation-ticket" className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
      
      {/* Top Success Banner */}
      <div className="bg-white border border-emerald-300 rounded-xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Booking Confirmed! (CNF)</h2>
              <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold font-mono">
                PNR: {ticket.pnrNumber}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Electronic Reservation Slip (ERS) generated. SMS & Email sent to passenger.
            </p>
          </div>
        </div>

        {/* Quick Action Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-save-offline-ticket"
            type="button"
            onClick={handleSaveOfflineClick}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              savedOfflineState
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300'
            }`}
          >
            {savedOfflineState ? <BookmarkCheck className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            <span>{savedOfflineState ? 'Saved in Offline Wallet' : 'Save for Offline Access'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold border border-slate-300 transition flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print ERS</span>
          </button>

          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold border border-slate-300 transition flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {copiedMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs text-center font-semibold animate-in fade-in">
          {copiedMsg}
        </div>
      )}

      {/* Official Electronic Reservation Slip (ERS) Card */}
      <div className="bg-white border border-slate-300 rounded-xl p-6 md:p-8 shadow-sm relative overflow-hidden text-slate-800 font-sans">
        
        {/* Official Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-[#005288] text-white flex items-center justify-center shadow-xs">
              <Train className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase font-bold text-[#F15A24] tracking-widest">
                INDIAN RAILWAYS • IRCTC e-TICKETING
              </div>
              <h1 className="text-lg font-bold text-[#005288]">ELECTRONIC RESERVATION SLIP (ERS)</h1>
            </div>
          </div>

          <div className="text-right">
            <div className="text-[11px] text-slate-500">Transaction ID</div>
            <div className="font-mono text-xs font-bold text-slate-800">{resolvedTransactionId}</div>
            <div className="text-[10px] text-slate-400">{resolvedPaymentTime}</div>
          </div>
        </div>

        {/* Train & Journey Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-5 border-b border-slate-200 text-xs">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Train No. & Name</span>
            <span className="font-bold text-slate-900 text-sm">{ticket.trainNumber} / {ticket.trainName}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Class & Quota</span>
            <span className="font-bold text-[#005288] text-sm">{ticket.coachClass} • {ticket.quota} {ticket.isTatkal ? '(Tatkal)' : ''}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Date of Journey</span>
            <span className="font-bold text-slate-900 text-sm">{ticket.journeyDate}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Charting Status</span>
            <span className="font-bold text-emerald-700 text-sm">
              {ticket.chartStatus === 'CHART_PREPARED' ? 'Chart Prepared' : 'Chart Not Prepared'}
            </span>
          </div>
        </div>

        {/* Departure vs Arrival Stations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5 border-b border-slate-200 text-xs">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-[10px] uppercase font-bold text-[#005288] mb-1">Boarding From</div>
            <div className="text-base font-bold text-slate-900">{ticket.fromStation.name} ({ticket.fromStation.code})</div>
            <div className="text-slate-600 mt-1 flex items-center justify-between">
              <span>Departure: <strong className="text-slate-900 font-mono">{ticket.departureTime}</strong></span>
              <span>Platform: <strong className="text-[#F15A24] font-bold">{ticket.platformNumber}</strong></span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="text-[10px] uppercase font-bold text-[#005288] mb-1">Destination To</div>
            <div className="text-base font-bold text-slate-900">{ticket.toStation.name} ({ticket.toStation.code})</div>
            <div className="text-slate-600 mt-1 flex items-center justify-between">
              <span>Arrival: <strong className="text-slate-900 font-mono">{ticket.arrivalTime}</strong></span>
              <span>Duration: <strong className="text-slate-700">{ticket.duration}</strong></span>
            </div>
          </div>
        </div>

        {/* Passenger Seat Allocation Table */}
        <div className="py-5 border-b border-slate-200">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
            Passenger Allocation & Confirmed Berths
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-3 rounded-l">#</th>
                  <th className="p-3">Passenger Name</th>
                  <th className="p-3">Age / Gender</th>
                  <th className="p-3">Coach</th>
                  <th className="p-3">Berth / Seat</th>
                  <th className="p-3">Berth Type</th>
                  <th className="p-3 rounded-r">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {ticket.passengers.map((p, idx) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="p-3 text-slate-400 font-mono">{idx + 1}</td>
                    <td className="p-3 text-slate-900 font-bold">{p.fullName}</td>
                    <td className="p-3 text-slate-600">{p.age} Yrs / {p.gender.slice(0, 1)}</td>
                    <td className="p-3 font-mono font-bold text-[#005288]">{p.allocatedCoach || 'C4'}</td>
                    <td className="p-3 font-mono font-bold text-[#F15A24] text-sm">{p.allocatedSeat || '24'}</td>
                    <td className="p-3 text-slate-600">
                      {p.allocatedBerth ? BERTH_LABELS[p.allocatedBerth]?.label : 'Lower Berth'}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                        CNF (Confirmed)
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coach Position Diagram */}
        <div className="py-5 border-b border-slate-200">
          <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-2">
            Coach Position on Platform (Relative to Engine):
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-center text-[#005288] font-bold overflow-x-auto">
            {ticket.coachPosition || 'Engine ➔ [C1] ➔ [C2] ➔ [C3] ➔ [C4 (YOUR COACH)] ➔ [C5] ➔ [E1] ➔ Guard'}
          </div>
        </div>

        {/* QR Code & Payment Breakdown */}
        <div className="pt-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-slate-50 border border-slate-200 p-2 rounded-lg flex items-center justify-center shrink-0">
              <QrCode className="w-16 h-16 text-slate-900" />
            </div>
            <div className="text-xs text-slate-600">
              <div className="font-bold text-slate-900">IRCTC Official Ticket QR</div>
              <div className="text-[10px] mt-0.5">Encrypted with Indian Railways Security Key. TTE can scan directly from this screen.</div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Valid Govt. Photo ID required during travel
              </div>
            </div>
          </div>

          <div className="text-right text-xs">
            <div className="text-slate-500">Total Fare Paid:</div>
            <div className="text-2xl font-bold text-[#F15A24] font-mono tabular-nums">₹{resolvedTotalPaid.toFixed(2)}</div>
            <div className="text-[10px] text-slate-400">Includes GST & IRCTC Convenience Charges</div>
          </div>
        </div>
      </div>

      {/* Next Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <button
          type="button"
          onClick={onGoToLiveTrack}
          className="px-5 py-2.5 bg-blue-50 hover:bg-blue-100 text-[#005288] border border-blue-200 rounded-lg text-xs font-bold transition flex items-center gap-2"
        >
          <MapPin className="w-4 h-4" />
          <span>Track Live Train GPS & Platform</span>
        </button>

        <button
          type="button"
          onClick={onGoToHome}
          className="px-6 py-2.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-xs rounded-lg shadow-md transition flex items-center gap-2"
        >
          <span>Book Another Ticket</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
