import React, { useState } from 'react';
import { User, Lock, KeyRound, ShieldCheck, Zap, ArrowRight, Train, CheckCircle2, RefreshCw, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';
import { SAVED_PASSENGERS } from '../data/trainsData';
import { signInWithGoogleDetailed } from '../firebase';
import { GoogleLogoIcon } from './GoogleLogoIcon';

interface LoginScreenProps {
  onLoginSuccess: (user: UserProfile) => void;
  onContinueAsGuest: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onContinueAsGuest }) => {
  const [authMode, setAuthMode] = useState<'MPIN' | 'PASSWORD'>('MPIN');
  const [mPin, setMPin] = useState<string>('');
  const [username, setUsername] = useState<string>('rahul_sharma_irctc');
  const [password, setPassword] = useState<string>('RailConnect@2026');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [captchaInput, setCaptchaInput] = useState<string>('');
  const [captchaCode, setCaptchaCode] = useState<string>('R7K9M');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [errorTone, setErrorTone] = useState<'ERROR' | 'WARN'>('ERROR');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);

  const refreshCaptcha = () => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
    setCaptchaInput('');
  };

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    if (authMode === 'MPIN') {
      if (mPin.length !== 4) {
        setErrorMsg('Please enter your 4-digit security mPIN');
        return;
      }
    } else {
      if (!username.trim() || !password.trim()) {
        setErrorMsg('Please enter both IRCTC username and password');
        return;
      }
      if (captchaInput.toUpperCase() !== captchaCode.toUpperCase()) {
        setErrorMsg('Invalid Captcha code. Please enter the characters shown.');
        refreshCaptcha();
        return;
      }
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const user: UserProfile = {
        username: username.trim() || 'rahul_sharma_irctc',
        fullName: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        mobile: '+91 98765 43210',
        isLoggedIn: true,
        mPinSet: true,
        walletBalance: 4500.0,
        aadhaarVerified: true,
        savedPassengers: SAVED_PASSENGERS,
        seatAlerts: [],
        authProvider: 'DEMO',
        photoURL: null
      };
      onLoginSuccess(user);
    }, 600);
  };

  const handleQuickDemoLogin = (type: 'COMMUTER' | 'TATKAL' | 'SENIOR') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      let user: UserProfile;
      if (type === 'COMMUTER') {
        user = {
          username: 'rahul_sharma_irctc',
          fullName: 'Rahul Sharma',
          email: 'rahul.sharma@example.com',
          mobile: '+91 98765 43210',
          isLoggedIn: true,
          mPinSet: true,
          walletBalance: 5420.5,
          aadhaarVerified: true,
          savedPassengers: SAVED_PASSENGERS,
          seatAlerts: [],
          authProvider: 'DEMO',
          photoURL: null
        };
      } else if (type === 'TATKAL') {
        user = {
          username: 'tatkal_speed_pro',
          fullName: 'Vikram Malhotra (Tatkal Pro)',
          email: 'vikram.tatkal@example.com',
          mobile: '+91 98111 22334',
          isLoggedIn: true,
          mPinSet: true,
          walletBalance: 12500.0,
          aadhaarVerified: true,
          savedPassengers: SAVED_PASSENGERS,
          seatAlerts: [],
          authProvider: 'DEMO',
          photoURL: null
        };
      } else {
        user = {
          username: 'rameshwar_senior',
          fullName: 'Rameshwar Sharma (Senior)',
          email: 'rameshwar.sharma@example.com',
          mobile: '+91 94220 11223',
          isLoggedIn: true,
          mPinSet: true,
          walletBalance: 3200.0,
          aadhaarVerified: true,
          savedPassengers: SAVED_PASSENGERS.filter(p => p.fullName.includes('Senior')),
          seatAlerts: [],
          authProvider: 'DEMO',
          photoURL: null
        };
      }
      onLoginSuccess(user);
    }, 500);
  };

  const handleGoogleCloudSignIn = async () => {
    setErrorMsg('');
    setErrorTone('ERROR');
    setIsGoogleLoading(true);
    try {
      const res = await signInWithGoogleDetailed();
      if (!res.user) {
        setErrorTone(res.cancelled ? 'WARN' : 'ERROR');
        setErrorMsg(res.errorMessage || 'Google Sign-In could not be completed. Please try again.');
        return;
      }
      const fbUser = res.user;
      onLoginSuccess({
        username: fbUser.email?.split('@')[0] || 'google_rail_user',
        fullName: fbUser.displayName || 'IRCTC Passenger',
        email: fbUser.email || '',
        mobile: '',
        isLoggedIn: true,
        mPinSet: false,
        walletBalance: 0,
        aadhaarVerified: false,
        savedPassengers: [],
        seatAlerts: [],
        photoURL: fbUser.photoURL || null,
        authProvider: 'GOOGLE',
        firebaseUid: fbUser.uid,
      });
    } catch {
      setErrorTone('ERROR');
      setErrorMsg('Could not sign in with Google right now. You can continue in Guest Local mode.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div id="irctc-login-screen" className="min-h-screen bg-[#F0F2F5] text-slate-800 flex flex-col justify-between relative">
      
      {/* Top Brand Bar */}
      <header className="w-full bg-[#005288] text-white px-6 py-3.5 flex items-center justify-between shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white text-[#005288] flex items-center justify-center font-bold text-xl shadow-xs">
            <Train className="w-6 h-6 text-[#005288]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-wider text-white">IRCTC</span>
              <span className="bg-[#F15A24] text-white text-xs px-2 py-0.5 rounded font-bold">RailConnect</span>
            </div>
            <p className="text-xs text-blue-100">Indian Railways Official Ticketing & Live Tracking</p>
          </div>
        </div>

        <button
          id="btn-skip-guest"
          onClick={onContinueAsGuest}
          className="text-xs text-blue-100 hover:text-white transition flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-400 hover:border-white"
        >
          <span>Continue as Guest</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center p-4 z-10">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden p-6 md:p-8">
          
          {/* Header */}
          <div className="text-center mb-5">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-[#005288] border border-blue-100 mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Sign in to RailConnect</h1>
            <p className="text-xs text-slate-500 mt-1">Sync tickets, live alerts, and preferences across devices</p>
          </div>

          {/* Primary Google Sign-In CTA */}
          <div className="mb-5">
            <button
              id="btn-google-cloud-login"
              type="button"
              onClick={handleGoogleCloudSignIn}
              disabled={isGoogleLoading || isLoading}
              className="w-full py-3 px-4 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-800 border border-slate-300 hover:border-slate-400 font-semibold text-sm rounded-lg shadow-xs transition flex items-center justify-center gap-3 disabled:opacity-60 whitespace-nowrap"
            >
              {isGoogleLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#005288]" />
                  <span>Opening Google Sign-In...</span>
                </>
              ) : (
                <>
                  <GoogleLogoIcon className="w-5 h-5 shrink-0" />
                  <span>Continue with Google</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-slate-500 text-center mt-2">
              Recommended · Real-time Cloud Firestore sync with your Google account
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className={`mb-4 p-3 rounded-lg flex items-start gap-2 text-xs border ${
                errorTone === 'WARN'
                  ? 'bg-amber-50 border-amber-200 text-amber-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Or use mPIN / Demo login
              </span>
            </div>
          </div>

          {/* Mode Switcher (4-Digit mPIN vs Username & Password) */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg border border-slate-200 mb-5">
            <button
              id="tab-auth-mpin"
              type="button"
              onClick={() => { setAuthMode('MPIN'); setErrorMsg(''); }}
              className={`py-2 text-xs font-semibold rounded-md transition flex items-center justify-center gap-1.5 ${
                authMode === 'MPIN'
                  ? 'bg-[#005288] text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>4-Digit Quick mPIN</span>
            </button>

            <button
              id="tab-auth-password"
              type="button"
              onClick={() => { setAuthMode('PASSWORD'); setErrorMsg(''); }}
              className={`py-2 text-xs font-semibold rounded-md transition flex items-center justify-center gap-1.5 ${
                authMode === 'PASSWORD'
                  ? 'bg-[#005288] text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>User ID & Password</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authMode === 'MPIN' ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Enter 4-Digit Security PIN
                </label>
                <div className="flex justify-between gap-3 mb-2">
                  {[0, 1, 2, 3].map((index) => (
                    <input
                      key={index}
                      id={`mpin-box-${index}`}
                      type="password"
                      maxLength={1}
                      inputMode="numeric"
                      value={mPin[index] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^[0-9]?$/.test(val)) {
                          let nextPin = mPin.split('');
                          nextPin[index] = val;
                          const combined = nextPin.join('');
                          setMPin(combined);
                          if (val && index < 3) {
                            const nextInput = document.getElementById(`mpin-box-${index + 1}`);
                            nextInput?.focus();
                          }
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Backspace' && !mPin[index] && index > 0) {
                          const prevInput = document.getElementById(`mpin-box-${index - 1}`);
                          prevInput?.focus();
                        }
                      }}
                      className="w-16 h-14 text-center text-2xl font-bold bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005288] text-slate-900"
                      placeholder="•"
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                  <button
                    type="button"
                    onClick={() => setMPin('1234')}
                    className="text-[#005288] font-semibold hover:underline"
                  >
                    Use default PIN (1234)
                  </button>
                  <span className="flex items-center gap-1 text-emerald-700 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
                  </span>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    IRCTC Registered Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="input-login-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. rahul_sharma_irctc"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005288]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="input-login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter IRCTC password"
                      className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005288]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Captcha Box */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    IRCTC Security Captcha
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input
                        id="input-login-captcha"
                        type="text"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        placeholder="Enter captcha text"
                        maxLength={6}
                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 font-mono tracking-widest placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005288] uppercase"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-300 px-3 py-1.5 rounded-lg">
                      <span className="font-mono font-bold text-base text-[#005288] tracking-wider select-none line-through decoration-slate-400">
                        {captchaCode}
                      </span>
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        title="Reload Captcha"
                        className="p-1 hover:text-slate-900 text-slate-500 transition"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCaptchaInput(captchaCode)}
                    className="text-[11px] text-[#005288] font-semibold hover:underline mt-1"
                  >
                    Auto-fill captcha code
                  </button>
                </div>
              </>
            )}

            {/* Login Button */}
            <button
              id="btn-submit-login"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold rounded-lg shadow-md transition flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying with IRCTC Gateway...</span>
                </>
              ) : (
                <>
                  <span>Sign In to IRCTC RailConnect</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Preset Buttons */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 text-center mb-3">
              Fast 1-Click Demo Profiles
            </p>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                id="btn-demo-commuter"
                onClick={() => handleQuickDemoLogin('COMMUTER')}
                className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-lg text-left transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center text-xs font-bold">
                    RS
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-[#005288] transition">Rahul Sharma (Verified)</div>
                    <div className="text-[10px] text-slate-500">e-Wallet ₹5,420 • Master Passenger List Ready</div>
                  </div>
                </div>
                <Zap className="w-3.5 h-3.5 text-[#F15A24]" />
              </button>

              <button
                type="button"
                id="btn-demo-tatkal"
                onClick={() => handleQuickDemoLogin('TATKAL')}
                className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-lg text-left transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-orange-50 text-[#F15A24] border border-orange-200 flex items-center justify-center text-xs font-bold">
                    ⚡
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-[#F15A24] transition">Tatkal Superuser Pro</div>
                    <div className="text-[10px] text-slate-500">Pre-loaded ₹12,500 • Instant Checkout Mode</div>
                  </div>
                </div>
                <Zap className="w-3.5 h-3.5 text-[#F15A24]" />
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-center">
            <button
              id="btn-continue-guest-bottom"
              type="button"
              onClick={onContinueAsGuest}
              disabled={isGoogleLoading || isLoading}
              className="text-xs text-slate-600 hover:text-[#005288] font-medium transition underline underline-offset-2 disabled:opacity-50"
            >
              Skip login &amp; explore trains in Guest Local mode
            </button>
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="w-full py-3 px-6 bg-white border-t border-slate-200 text-center text-[11px] text-slate-500 flex flex-wrap items-center justify-center gap-4 z-10">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
          IRCTC Authorized NextGen e-Ticketing
        </span>
        <span>•</span>
        <span>Aadhaar KYC Enabled (Up to 24 tickets/month)</span>
        <span>•</span>
        <span>Rail Madad 139 Support</span>
      </footer>
    </div>
  );
};
