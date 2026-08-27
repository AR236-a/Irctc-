import React, { useState, useEffect } from 'react';
import { Train, Clock, Zap, MapPin, Search, Bell, Wifi, WifiOff, Bot, User, LogOut, Wallet, ShieldCheck, Ticket } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderNavbarProps {
  activeTab: 'BOOKING' | 'LIVE_TRACK' | 'PNR_STATUS' | 'DYNAMIC_PRICING' | 'OFFLINE_WALLET' | 'RAIL_SAATHI';
  onTabChange: (tab: 'BOOKING' | 'LIVE_TRACK' | 'PNR_STATUS' | 'DYNAMIC_PRICING' | 'OFFLINE_WALLET' | 'RAIL_SAATHI') => void;
  user: UserProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  isOfflineMode: boolean;
  onToggleOfflineMode: () => void;
  unreadAlertsCount: number;
  onOpenAlertsModal: () => void;
  offlineTicketsCount: number;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  activeTab,
  onTabChange,
  user,
  onOpenLogin,
  onLogout,
  isOfflineMode,
  onToggleOfflineMode,
  unreadAlertsCount,
  onOpenAlertsModal,
  offlineTicketsCount
}) => {
  const [istTime, setIstTime] = useState<string>('');
  const [tatkalMessage, setTatkalMessage] = useState<{ text: string; isLive: boolean }>({
    text: 'AC Tatkal opens 10:00 AM IST',
    isLive: false
  });
  const [showProfileMenu, setShowProfileMenu] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      const formatted = new Intl.DateTimeFormat('en-IN', options).format(now);
      setIstTime(formatted);

      // Check Tatkal window
      const istDate = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const hours = istDate.getHours();
      const minutes = istDate.getMinutes();

      if (hours === 10 && minutes < 30) {
        setTatkalMessage({ text: 'AC TATKAL BOOKING ACTIVE (10:00 - 10:30 AM)', isLive: true });
      } else if (hours === 11 && minutes < 30) {
        setTatkalMessage({ text: 'NON-AC TATKAL BOOKING ACTIVE (11:00 - 11:30 AM)', isLive: true });
      } else if (hours < 10) {
        const minsLeft = (10 - hours) * 60 - minutes;
        setTatkalMessage({ text: `AC Tatkal opens in ${Math.floor(minsLeft / 60)}h ${minsLeft % 60}m`, isLive: false });
      } else if (hours < 11) {
        const minsLeft = (11 - hours) * 60 - minutes;
        setTatkalMessage({ text: `Non-AC Tatkal opens in ${minsLeft}m`, isLive: false });
      } else {
        setTatkalMessage({ text: 'Tatkal Quota: Tomorrow departures available', isLive: false });
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full bg-[#005288] text-white sticky top-0 z-40 shadow-md border-b-4 border-[#F15A24]">
      {/* Top Utility & Tatkal Countdown Bar */}
      <div className="bg-[#00416d] px-4 md:px-8 py-1.5 text-[11px] flex flex-wrap items-center justify-between gap-2 text-white/90 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-medium text-white/80">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-mono text-white font-bold">{istTime || '10:00:00 AM'} IST</span>
          </span>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold text-white/70 hidden sm:inline">Tatkal Window:</span>
            <span className={`px-2 py-0.5 rounded font-mono font-bold text-[11px] ${
              tatkalMessage.isLive
                ? 'bg-[#F15A24] text-white animate-pulse shadow-sm'
                : 'bg-white text-[#F15A24]'
            }`}>
              {tatkalMessage.text}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Offline Mode Toggle button */}
          <button
            id="btn-toggle-offline"
            type="button"
            onClick={onToggleOfflineMode}
            title={isOfflineMode ? "Switch to Online Mode" : "Simulate Offline Mode (Zero Network)"}
            className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold transition ${
              isOfflineMode
                ? 'bg-[#F15A24] text-white shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            {isOfflineMode ? (
              <>
                <WifiOff className="w-3 h-3 text-white" />
                <span>Offline Mode</span>
              </>
            ) : (
              <>
                <Wifi className="w-3 h-3 text-emerald-300" />
                <span>Live Connected</span>
              </>
            )}
          </button>

          {/* Seat alerts bell */}
          <button
            id="btn-seat-alerts-bell"
            type="button"
            onClick={onOpenAlertsModal}
            className="relative p-1 text-white/80 hover:text-white transition"
            title="Dynamic Seat Alerts"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F15A24] text-white rounded-full text-[9px] font-black flex items-center justify-center shadow-sm">
                {unreadAlertsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5 flex items-center justify-between gap-4">
        {/* IRCTC Logo & Identity */}
        <div
          onClick={() => onTabChange('BOOKING')}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-[#005288] font-black text-base tracking-tighter">IR</span>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>Indian Railways</span>
              <span className="font-light opacity-80">Connect</span>
            </h1>
            <p className="text-[10px] text-white/70 font-medium tracking-wide uppercase">Official NextGen e-Ticketing</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#00416d]/80 p-1 rounded-lg border border-white/10">
          <button
            id="nav-tab-booking"
            type="button"
            onClick={() => onTabChange('BOOKING')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'BOOKING'
                ? 'bg-[#F15A24] text-white shadow-sm'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Book Tickets & Seats</span>
          </button>

          <button
            id="nav-tab-live-track"
            type="button"
            onClick={() => onTabChange('LIVE_TRACK')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'LIVE_TRACK'
                ? 'bg-[#F15A24] text-white shadow-sm'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Live Train Status</span>
          </button>

          <button
            id="nav-tab-pnr"
            type="button"
            onClick={() => onTabChange('PNR_STATUS')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'PNR_STATUS'
                ? 'bg-[#F15A24] text-white shadow-sm'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>PNR Status</span>
          </button>

          <button
            id="nav-tab-pricing-alerts"
            type="button"
            onClick={() => onTabChange('DYNAMIC_PRICING')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'DYNAMIC_PRICING'
                ? 'bg-[#F15A24] text-white shadow-sm'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Dynamic Fares & Alerts</span>
          </button>

          <button
            id="nav-tab-offline-wallet"
            type="button"
            onClick={() => onTabChange('OFFLINE_WALLET')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'OFFLINE_WALLET'
                ? 'bg-[#F15A24] text-white shadow-sm'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Offline Trips ({offlineTicketsCount})</span>
          </button>

          <button
            id="nav-tab-rail-saathi"
            type="button"
            onClick={() => onTabChange('RAIL_SAATHI')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'RAIL_SAATHI'
                ? 'bg-amber-400 text-[#005288] shadow-sm'
                : 'text-amber-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Rail Saathi AI</span>
          </button>
        </nav>

        {/* User Account / Login State */}
        <div className="flex items-center gap-2 relative">
          {user ? (
            <div className="relative">
              <button
                id="btn-user-profile"
                type="button"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2.5 px-3 py-1.5 bg-[#00416d] hover:bg-[#00365c] border border-white/20 rounded-lg transition"
              >
                <div className="w-7 h-7 rounded-full bg-blue-300 text-[#005288] font-bold text-xs flex items-center justify-center">
                  {user.fullName.charAt(0)}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{user.fullName}</span>
                    {user.aadhaarVerified && <ShieldCheck className="w-3 h-3 text-emerald-300" />}
                  </div>
                  <div className="text-[10px] text-amber-300 font-mono">₹{user.walletBalance.toFixed(2)}</div>
                </div>
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2 text-slate-800">
                  <div className="p-2 border-b border-slate-100 mb-2">
                    <div className="text-xs font-bold text-slate-900">{user.fullName}</div>
                    <div className="text-[11px] text-slate-500">@{user.username}</div>
                    <div className="mt-1 flex items-center gap-1.5 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" /> Aadhaar KYC Verified
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50 text-[#005288] border border-blue-100 font-medium">
                      <span className="flex items-center gap-1.5">
                        <Wallet className="w-3.5 h-3.5 text-[#005288]" />
                        <span>IRCTC e-Wallet</span>
                      </span>
                      <span className="font-mono font-bold text-[#F15A24]">₹{user.walletBalance.toFixed(2)}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onTabChange('OFFLINE_WALLET');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left p-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition flex items-center justify-between"
                    >
                      <span>Saved Offline Passes</span>
                      <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-bold">{offlineTicketsCount}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onLogout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left p-2 rounded-lg hover:bg-rose-50 text-rose-600 transition flex items-center gap-2 mt-1 border-t border-slate-100 pt-2 font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              id="btn-nav-login"
              type="button"
              onClick={onOpenLogin}
              className="px-4 py-2 bg-[#F15A24] hover:bg-[#d84e1d] text-white text-xs font-bold rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5" />
              <span>IRCTC Sign In</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="lg:hidden flex items-center justify-around border-t border-white/10 bg-[#00416d] py-2 px-1 text-[10px] overflow-x-auto">
        <button
          onClick={() => onTabChange('BOOKING')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'BOOKING' ? 'text-[#F15A24] bg-white font-bold' : 'text-white/80'
          }`}
        >
          <Ticket className="w-4 h-4" />
          <span>Book</span>
        </button>

        <button
          onClick={() => onTabChange('LIVE_TRACK')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'LIVE_TRACK' ? 'text-[#F15A24] bg-white font-bold' : 'text-white/80'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Live GPS</span>
        </button>

        <button
          onClick={() => onTabChange('PNR_STATUS')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'PNR_STATUS' ? 'text-[#F15A24] bg-white font-bold' : 'text-white/80'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>PNR</span>
        </button>

        <button
          onClick={() => onTabChange('DYNAMIC_PRICING')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'DYNAMIC_PRICING' ? 'text-[#F15A24] bg-white font-bold' : 'text-white/80'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Fares</span>
        </button>

        <button
          onClick={() => onTabChange('OFFLINE_WALLET')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'OFFLINE_WALLET' ? 'text-[#F15A24] bg-white font-bold' : 'text-white/80'
          }`}
        >
          <Wallet className="w-4 h-4" />
          <span>Trips ({offlineTicketsCount})</span>
        </button>

        <button
          onClick={() => onTabChange('RAIL_SAATHI')}
          className={`flex flex-col items-center gap-1 px-2 py-1 rounded ${
            activeTab === 'RAIL_SAATHI' ? 'text-[#005288] bg-amber-300 font-bold' : 'text-white/80'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Rail Saathi</span>
        </button>
      </div>
    </header>
  );
};
