import React, { useState, useEffect } from 'react';
import { UserProfile, PaymentDetails } from '../types';
import { ShieldCheck, Lock, QrCode, CreditCard, Landmark, Wallet, CheckCircle2, ArrowRight, X, RefreshCw, Smartphone } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PaymentModalProps {
  totalAmount: number;
  user: UserProfile | null;
  onPaymentSuccess: (payment: PaymentDetails) => void;
  onClose: () => void;
  trainName: string;
  trainNumber: string;
  isTatkal: boolean;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  totalAmount,
  user,
  onPaymentSuccess,
  onClose,
  trainName,
  trainNumber,
  isTatkal
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'E_WALLET' | 'IPAY_UPI' | 'CREDIT_DEBIT_CARD' | 'NET_BANKING' | 'PAY_LATER'>('E_WALLET');
  const [upiId, setUpiId] = useState<string>('rahul@okaxis');
  const [cardNumber, setCardNumber] = useState<string>('4532 •••• •••• 8921');
  const [cardExpiry, setCardExpiry] = useState<string>('08/29');
  const [cardCvv, setCardCvv] = useState<string>('482');
  const [selectedBank, setSelectedBank] = useState<string>('SBI');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showOtpScreen, setShowOtpScreen] = useState<boolean>(false);
  const [otpValue, setOtpValue] = useState<string>('8492');
  const [timerSeconds, setTimerSeconds] = useState<number>(300); // 5 mins checkout session

  useEffect(() => {
    const timer = setInterval(() => {
      setTimerSeconds(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInitiatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowOtpScreen(true);
    }, 800);
  };

  const handleVerifyOtpAndComplete = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log('Confetti triggered');
      }

      const paymentDetails: PaymentDetails = {
        method: selectedMethod,
        transactionId: `TXN_IRCTC_${Math.floor(1000000 + Math.random() * 9000000)}`,
        paymentTime: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        status: 'SUCCESS',
        amount: totalAmount,
        convenienceFee: 17.70,
        travelInsuranceFee: 0.45,
        gstAmount: Math.round(totalAmount * 0.05),
        totalPaid: totalAmount
      };

      onPaymentSuccess(paymentDetails);
    }, 1200);
  };

  const walletBalance = user?.walletBalance || 5420.0;
  const hasSufficientWallet = walletBalance >= totalAmount;

  return (
    <div id="modal-payment-gateway" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#005288] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/15 text-white flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">IRCTC Multi-Option Payment Gateway</h3>
                <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded font-bold">
                  256-Bit SSL
                </span>
              </div>
              <p className="text-xs text-white/80">
                {trainNumber} - {trainName} • Session Expiry in <span className="font-mono text-amber-300 font-bold">{formatTimer(timerSeconds)}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {showOtpScreen ? (
          /* Bank 3D Secure OTP Screen */
          <div className="p-6 md:p-8 text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-slate-900">Bank OTP Authorization</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                One Time Password (OTP) has been sent to your registered mobile number <span className="text-slate-900 font-mono font-bold">+91 98*** **210</span>
              </p>
            </div>

            <div className="max-w-xs mx-auto">
              <label className="block text-xs font-semibold text-slate-600 mb-2">Enter 4-Digit Bank OTP</label>
              <input
                id="input-payment-otp"
                type="text"
                maxLength={4}
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                className="w-full text-center py-3 bg-slate-50 border border-slate-300 rounded-lg text-2xl font-bold text-slate-900 font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-[#005288]"
              />
              <div className="text-[11px] text-slate-500 mt-2 flex justify-between">
                <button type="button" onClick={() => setOtpValue('8492')} className="text-[#005288] font-semibold hover:underline">
                  Auto-fill demo OTP (8492)
                </button>
                <span>Resend in 24s</span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 max-w-sm mx-auto text-left text-xs space-y-1">
              <div className="flex justify-between text-slate-600">
                <span>Merchant:</span>
                <span className="text-slate-900 font-semibold">IRCTC Indian Railways</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Total Charge:</span>
                <span className="text-[#F15A24] font-mono font-bold">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-3 max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => setShowOtpScreen(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition"
              >
                Cancel
              </button>
              <button
                id="btn-verify-complete-payment"
                type="button"
                onClick={handleVerifyOtpAndComplete}
                disabled={isProcessing || otpValue.length < 4}
                className="flex-1 py-2.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold rounded-lg text-xs shadow-md transition flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Authorizing...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Pay ₹{totalAmount.toFixed(2)}</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Payment Method Selection Screen */
          <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Left Method Tabs */}
            <div className="md:col-span-5 space-y-2 border-r border-slate-100 pr-0 md:pr-4">
              <button
                type="button"
                id="pm-tab-wallet"
                onClick={() => setSelectedMethod('E_WALLET')}
                className={`w-full text-left p-3 rounded-lg border transition flex items-center justify-between ${
                  selectedMethod === 'E_WALLET'
                    ? 'bg-blue-50 border-[#005288] text-[#005288] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Wallet className="w-4 h-4 text-[#005288]" />
                  <div>
                    <div className="text-xs font-bold">IRCTC e-Wallet</div>
                    <div className="text-[10px] text-emerald-600 font-semibold">⚡ 1-Sec Tatkal Speed</div>
                  </div>
                </div>
                <span className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded font-mono">₹{walletBalance.toFixed(0)}</span>
              </button>

              <button
                type="button"
                id="pm-tab-upi"
                onClick={() => setSelectedMethod('IPAY_UPI')}
                className={`w-full text-left p-3 rounded-lg border transition flex items-center justify-between ${
                  selectedMethod === 'IPAY_UPI'
                    ? 'bg-blue-50 border-[#005288] text-[#005288] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-4 h-4 text-[#F15A24]" />
                  <div>
                    <div className="text-xs font-bold">UPI / GPay / PhonePe</div>
                    <div className="text-[10px] text-slate-500">Scan QR or enter VPA</div>
                  </div>
                </div>
                <span className="text-[10px] text-[#005288] font-bold">Zero Surcharge</span>
              </button>

              <button
                type="button"
                id="pm-tab-cards"
                onClick={() => setSelectedMethod('CREDIT_DEBIT_CARD')}
                className={`w-full text-left p-3 rounded-lg border transition flex items-center justify-between ${
                  selectedMethod === 'CREDIT_DEBIT_CARD'
                    ? 'bg-blue-50 border-[#005288] text-[#005288] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-xs font-bold">Credit / Debit Card</div>
                    <div className="text-[10px] text-slate-500">RuPay, Visa, Master, Amex</div>
                  </div>
                </div>
              </button>

              <button
                type="button"
                id="pm-tab-netbanking"
                onClick={() => setSelectedMethod('NET_BANKING')}
                className={`w-full text-left p-3 rounded-lg border transition flex items-center justify-between ${
                  selectedMethod === 'NET_BANKING'
                    ? 'bg-blue-50 border-[#005288] text-[#005288] font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Landmark className="w-4 h-4 text-purple-600" />
                  <div>
                    <div className="text-xs font-bold">Net Banking</div>
                    <div className="text-[10px] text-slate-500">SBI, HDFC, ICICI, Axis</div>
                  </div>
                </div>
              </button>
            </div>

            {/* Right Method Details Pane */}
            <div className="md:col-span-7 flex flex-col justify-between">
              
              {/* e-Wallet Pane */}
              {selectedMethod === 'E_WALLET' && (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-600">Available Wallet Balance:</span>
                      <span className="text-lg font-mono font-bold text-[#005288]">₹{walletBalance.toFixed(2)}</span>
                    </div>
                    {hasSufficientWallet ? (
                      <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Sufficient balance for instant 1-click checkout</span>
                      </div>
                    ) : (
                      <div className="text-[11px] text-rose-600">
                        Insufficient balance. Please choose UPI or Card.
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900">
                    💡 <strong>Tatkal Pro Tip:</strong> IRCTC e-Wallet avoids bank redirection latency and provides 99.8% payment success rate during 10:00 AM rush.
                  </div>
                </div>
              )}

              {/* UPI Pane */}
              {selectedMethod === 'IPAY_UPI' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Enter UPI ID / VPA</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. mobile@upi or username@okaxis"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288]"
                    />
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center gap-3">
                    <div className="w-14 h-14 bg-white p-1 rounded border border-slate-300 shrink-0 flex items-center justify-center">
                      <QrCode className="w-12 h-12 text-slate-900" />
                    </div>
                    <div className="text-xs text-slate-700">
                      <div className="font-bold text-slate-900">Dynamic IRCTC Bharat QR</div>
                      <div className="text-[10px] text-slate-500">Open GPay / PhonePe / Paytm camera to scan and pay ₹{totalAmount.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Card Pane */}
              {selectedMethod === 'CREDIT_DEBIT_CARD' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288] font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288] font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#005288] font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Net Banking Pane */}
              {selectedMethod === 'NET_BANKING' && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-600">Select Bank</label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Punjab National Bank', 'Axis Bank', 'Bank of Baroda'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => setSelectedBank(bank)}
                        className={`p-2.5 rounded-lg border text-left font-semibold transition ${
                          selectedBank === bank
                            ? 'bg-blue-50 text-[#005288] border-[#005288]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Pay Action */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  id="btn-initiate-payment"
                  type="button"
                  onClick={handleInitiatePayment}
                  disabled={isProcessing || (selectedMethod === 'E_WALLET' && !hasSufficientWallet)}
                  className="w-full py-3 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-sm rounded-lg shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Contacting Bank Gateway...</span>
                    </>
                  ) : (
                    <>
                      <span>PAY ₹{totalAmount.toFixed(2)} NOW</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
