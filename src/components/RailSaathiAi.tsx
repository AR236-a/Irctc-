import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  User, 
  RefreshCw, 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Copy, 
  Check, 
  Trash2, 
  Sparkles, 
  Train,
  ArrowRight,
  Info
} from 'lucide-react';
import Markdown from 'react-markdown';
import { Train as TrainType } from '../types';
import {
  saveChatMessageToCloud,
  subscribeAiChatMessages,
  getLocalChatMessages,
  clearAiChatMessagesInCloud,
  isVerifiedCloudUser,
  FirebaseUser
} from '../firebase';

interface ChatMessage {
  id: string;
  sender: 'USER' | 'AI';
  text: string;
  timestamp: string;
  source?: string;
  suggestions?: string[];
}

interface RailSaathiAiProps {
  currentTrain?: TrainType | null;
  fromStationCode?: string;
  toStationCode?: string;
  journeyDate?: string;
  selectedQuota?: string;
  onNavigateTab?: (tab: 'BOOKING' | 'LIVE_TRACK' | 'PNR_STATUS' | 'DYNAMIC_PRICING' | 'OFFLINE_WALLET' | 'RAIL_SAATHI') => void;
  firebaseUser?: FirebaseUser | null;
}

export const RailSaathiAi: React.FC<RailSaathiAiProps> = ({
  currentTrain,
  fromStationCode = 'NDLS',
  toStationCode = 'BSB',
  journeyDate = '2026-08-26',
  selectedQuota = 'GN',
  onNavigateTab,
  firebaseUser = null
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: 'welcome_1',
        sender: 'AI',
        text: `### Namaste! 🙏 Welcome to Rail Saathi AI

I am your official **IRCTC Intelligent Travel & Railway Assistant**, powered by Gemini 3.7 and real-time Indian Railways knowledge.

---

#### 🚆 How I Can Assist Your Journey:
- **⚡ Tatkal 45-Sec Booking Secrets:** Master Passenger List pre-fill, exact opening seconds (AC @ 10:00 AM IST, Non-AC @ 11:00 AM IST), and zero-failure IRCTC e-Wallet payment flow.
- **💺 Coach & Berth Engineering:** Choosing best window seats (WS), Lower Berth (LB) for seniors, Upper (UB) for privacy, and Vistadome 360° glass views.
- **📈 Dynamic Flexi-Fares:** Real-time surge calculations for Rajdhani, Shatabdi, Duronto, and Premium Tatkal.
- **🎫 PNR & RAC Probability:** Estimating chart preparation confirmations and waiting list (GNWL vs RLWL) upgrade chances.
- **🍱 Onboard Pantry & E-Catering:** Meal timings on Vande Bharat, seat delivery with 10-digit PNR, and food safety policies.
- **💰 Refund & Cancellation Slabs:** Official clerkage charges, TDR filing timelines, and automatic waitlist refunds.

*Ask any question below or click a quick prompt!*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'RailSaathi Grounded System',
        suggestions: [
          'How to confirm a Tatkal ticket in 30 seconds?',
          'What is the difference between GNWL and RLWL waitlist?',
          'Explain IRCTC dynamic flexi-fare calculation',
          'What are the seat layout and window positions on Vande Bharat?'
        ]
      }
    ];
  });

  const [inputQuery, setInputQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [includeContext, setIncludeContext] = useState<boolean>(true);
  
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const verifiedUid = isVerifiedCloudUser(firebaseUser) ? firebaseUser.uid : null;

  // Real-time Firestore listener for chat history across devices
  useEffect(() => {
    if (!verifiedUid) {
      const localHistory = getLocalChatMessages();
      if (localHistory.length > 0) {
        setMessages((prev) => {
          const welcome = prev[0];
          const mapped: ChatMessage[] = localHistory.map((m) => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
            timestamp: m.timestamp,
            source: 'Local Saved',
          }));
          return welcome ? [welcome, ...mapped] : mapped;
        });
      }
      return;
    }

    const unsubscribe = subscribeAiChatMessages(
      verifiedUid,
      (cloudMessages) => {
        if (cloudMessages.length === 0) return;
        setMessages((prev) => {
          const welcome = prev[0]?.id?.startsWith('welcome') ? prev[0] : null;
          const mapped: ChatMessage[] = cloudMessages.map((m) => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
            timestamp: m.timestamp,
            source: 'Firestore Live',
          }));
          return welcome ? [welcome, ...mapped] : mapped;
        });
      },
      () => {}
    );
    return unsubscribe;
  }, [verifiedUid]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean markdown symbols for cleaner speech
    const cleanText = text
      .replace(/###/g, '')
      .replace(/\*\*/g, '')
      .replace(/•/g, '')
      .replace(/---/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = 'en-IN'; // Indian English cadence

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleSpeechRecognition = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice dictation is not supported in this browser. Please type your query.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputQuery(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error('Speech recognition error:', e);
      setIsListening(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Clear your conversation with Rail Saathi AI?')) {
      clearAiChatMessagesInCloud().catch(() => {});
      setMessages([
        {
          id: `welcome_${Date.now()}`,
          sender: 'AI',
          text: `Namaste! 🙏 Chat history cleared. How may I assist your railway travel today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          source: 'RailSaathi Grounded System',
          suggestions: [
            'How to confirm a Tatkal ticket in 30 seconds?',
            'What is the difference between GNWL and RLWL waitlist?',
            'Explain IRCTC dynamic flexi-fare calculation'
          ]
        }
      ]);
    }
  };

  const handleSendMessage = async (queryToSend?: string) => {
    const text = (queryToSend || inputQuery).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'USER',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    saveChatMessageToCloud({
      id: userMsg.id,
      sender: 'USER',
      text: userMsg.text,
      routeContext: `${fromStationCode}-${toStationCode}`
    }).catch(() => {});

    const contextPayload = includeContext ? {
      selectedTrain: currentTrain ? {
        trainNumber: currentTrain.trainNumber,
        trainName: currentTrain.trainName,
        type: currentTrain.type,
        fromStation: currentTrain.fromStation,
        toStation: currentTrain.toStation,
      } : null,
      route: `${fromStationCode} to ${toStationCode}`,
      journeyDate: journeyDate,
      quota: selectedQuota
    } : {};

    try {
      const response = await fetch('/api/gemini/rail-saathi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query: text,
          prompt: text,
          message: text,
          context: contextPayload 
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();
      const aiReply = data.answer || data.response || "Namaste! I am processing your railway inquiry. Please try again in a moment.";

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'AI',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source || 'Gemini 3.8 Flash',
        suggestions: data.suggestions || [
          'Tell me about RAC confirmation rules',
          'How does Tatkal booking work?',
          'What is the luggage allowance in 3A?'
        ]
      };

      setMessages(prev => [...prev, aiMsg]);
      saveChatMessageToCloud({
        id: aiMsg.id,
        sender: 'AI',
        text: aiMsg.text,
        routeContext: `${fromStationCode}-${toStationCode}`
      }).catch(() => {});
    } catch (err) {
      console.error('Rail Saathi Error:', err);
      // Fallback friendly response
      const fallbackMsg: ChatMessage = {
        id: `ai_fallback_${Date.now()}`,
        sender: 'AI',
        text: `### 🚆 Indian Railways Official Guidance:

- **Tatkal Opening Hours:** AC Classes (1A, 2A, 3A, 3E, CC, EC) open promptly at **10:00 AM IST**. Non-AC Classes (SL, 2S) open at **11:00 AM IST** 1 day prior to journey date from train origin.
- **Fast 45-Second Checkout:** Save your family in **Master Passenger List** in advance, and use **IRCTC e-Wallet** or **UPI Auto-Pay** for instantaneous zero-failure OTP confirmation.
- **RAC & Charting:** Charting is prepared **4 hours prior** to departure from source. RAC (Reservation Against Cancellation) guarantees legal boarding rights and converts to Confirmed seats when vacant quotas release.
- **Dynamic Flexi-Fare:** Increases by 10% for every 10% of seats sold, capped at 1.5x on Rajdhani, Shatabdi, and Duronto.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'RailSaathi Resilient Knowledge Base',
        suggestions: [
          'How to confirm a Tatkal ticket in 30 seconds?',
          'What is the difference between GNWL and RLWL waitlist?',
          'Explain IRCTC dynamic flexi-fare calculation'
        ]
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Get current active suggestions from the last AI message
  const lastAiMessage = [...messages].reverse().find(m => m.sender === 'AI');
  const activeSuggestions = lastAiMessage?.suggestions || [
    'How to confirm a Tatkal ticket in 30 seconds?',
    'What is the difference between GNWL and RLWL waitlist?',
    'Explain IRCTC dynamic flexi-fare calculation',
    'What are the seat layout and window positions on Vande Bharat?'
  ];

  return (
    <div id="section-rail-saathi-ai" className="max-w-4xl mx-auto space-y-4 animate-in fade-in pb-8">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#005288] to-[#00365c] text-white flex items-center justify-center font-bold shadow-sm">
            <Bot className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#005288]">Rail Saathi AI</h2>
              <span className="text-[10px] bg-blue-50 text-[#005288] font-black px-2 py-0.5 rounded border border-blue-200 uppercase tracking-wide">
                Gemini 3.7
              </span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Live Connected
              </span>
            </div>
            <p className="text-xs text-slate-500">Official IRCTC Intelligent Assistant • Tatkal, PNR, Berth & Fare Specialist</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Active Context Toggle Pill */}
          <button
            type="button"
            onClick={() => setIncludeContext(!includeContext)}
            title="Toggle whether current search context (route, train, date) is shared with AI"
            className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium transition flex items-center gap-1.5 ${
              includeContext
                ? 'bg-blue-50 border-blue-200 text-[#005288]'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            <Train className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Context:</span>
            <span className="font-bold">{fromStationCode} ➔ {toStationCode}</span>
          </button>

          {/* Clear conversation */}
          <button
            type="button"
            onClick={handleClearChat}
            title="Clear Chat History"
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-lg transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Context Badge (if active) */}
      {includeContext && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between text-[11px] text-slate-600">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-[#005288]" />
            <span>AI context linked: <strong>{fromStationCode} to {toStationCode}</strong> • Date: <strong>{journeyDate}</strong> • Quota: <strong>{selectedQuota}</strong> {currentTrain ? `• Train: ${currentTrain.trainNumber} (${currentTrain.trainName})` : ''}</span>
          </div>
          {onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab('BOOKING')}
              className="text-[#005288] hover:underline font-bold flex items-center gap-1"
            >
              <span>Change Route</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* Chat Messages Container */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm min-h-[460px] max-h-[580px] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'USER';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                  <Bot className="w-4 h-4 text-[#005288]" />
                </div>
              )}

              <div className={`max-w-2xl rounded-xl p-4 text-xs leading-relaxed ${
                isUser
                  ? 'bg-[#005288] text-white font-medium rounded-tr-none shadow-xs'
                  : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none shadow-2xs'
              }`}>
                {isUser ? (
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                ) : (
                  <div className="markdown-body space-y-2">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                )}

                {/* Message Footer: Timestamp, Source & Action Tools */}
                <div className={`mt-3 pt-2 border-t flex items-center justify-between text-[10px] ${
                  isUser ? 'border-white/20 text-blue-100' : 'border-slate-200 text-slate-400'
                }`}>
                  <div className="flex items-center gap-2">
                    <span>{msg.timestamp}</span>
                    {msg.source && (
                      <span className="font-mono bg-white/80 px-1.5 py-0.5 rounded text-slate-600 border border-slate-200">
                        {msg.source}
                      </span>
                    )}
                  </div>

                  {!isUser && (
                    <div className="flex items-center gap-1.5">
                      {/* Read Aloud Text-to-Speech Button */}
                      <button
                        type="button"
                        onClick={() => handleToggleSpeak(msg.id, msg.text)}
                        title={speakingId === msg.id ? "Stop voice" : "Read aloud"}
                        className={`p-1 rounded hover:bg-slate-200 transition ${
                          speakingId === msg.id ? 'text-[#F15A24] font-bold' : 'text-slate-500'
                        }`}
                      >
                        {speakingId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5 animate-pulse text-[#F15A24]" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Copy Button */}
                      <button
                        type="button"
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        title="Copy answer"
                        className="p-1 rounded hover:bg-slate-200 text-slate-500 transition"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 justify-start animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#005288] border border-blue-200 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-[#005288]" />
            </div>
            <div className="bg-slate-50 text-slate-700 border border-slate-200 rounded-xl rounded-tl-none p-4 text-xs flex items-center gap-3">
              <RefreshCw className="w-4 h-4 animate-spin text-[#005288]" />
              <div className="space-y-1">
                <div className="font-bold text-[#005288]">Rail Saathi is analyzing IRCTC live data...</div>
                <div className="text-[11px] text-slate-500">Checking Tatkal quota slabs, PNR charts, and railway regulations.</div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested 1-Tap Prompt Chips */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-bold px-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Recommended Railway Questions:</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
          {activeSuggestions.map((prompt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              disabled={isLoading}
              className="px-3.5 py-1.5 bg-white hover:bg-blue-50 text-slate-700 hover:text-[#005288] border border-slate-200 hover:border-blue-300 rounded-lg text-[11px] font-semibold transition shrink-0 whitespace-nowrap shadow-2xs disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input Bar */}
      <div className="bg-white border border-slate-300 focus-within:border-[#005288] focus-within:ring-2 focus-within:ring-blue-100 rounded-xl p-2 flex items-center gap-2 shadow-sm transition">
        {/* Voice Dictation Button */}
        <button
          type="button"
          onClick={handleToggleSpeechRecognition}
          title={isListening ? "Listening... click to stop" : "Speak to Rail Saathi (Voice input)"}
          className={`p-2.5 rounded-lg border transition flex items-center justify-center shrink-0 ${
            isListening 
              ? 'bg-rose-500 text-white animate-bounce border-rose-600' 
              : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
          }`}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        {/* Input Text Box */}
        <input
          id="input-rail-saathi-query"
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask Rail Saathi about Tatkal tricks, seat layouts, dynamic fares, or PNR status..."
          className="flex-1 px-3 py-2 bg-transparent text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none"
        />

        {/* Send Button */}
        <button
          id="btn-send-rail-saathi"
          type="button"
          onClick={() => handleSendMessage()}
          disabled={isLoading || !inputQuery.trim()}
          className="px-5 py-2.5 bg-[#F15A24] hover:bg-[#d84e1d] text-white font-bold text-xs rounded-lg transition flex items-center gap-1.5 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
        >
          <span>Ask</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Floating Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <button
          type="button"
          onClick={() => handleSendMessage("What are the exact step-by-step rules for Tatkal AC booking at 10 AM?")}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition shadow-2xs group"
        >
          <div className="text-xs font-bold text-[#005288] group-hover:text-[#F15A24] transition">⚡ Tatkal 10 AM Strategy</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Master list pre-fill & 0-drop payment tricks</div>
        </button>

        <button
          type="button"
          onClick={() => handleSendMessage("How is RAC berth confirmed and what are the chances of full berth?")}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition shadow-2xs group"
        >
          <div className="text-xs font-bold text-[#005288] group-hover:text-[#F15A24] transition">🎫 RAC & Waitlist Predictor</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Charting rules & RAC upgrade formulas</div>
        </button>

        <button
          type="button"
          onClick={() => handleSendMessage("Which seat is best: Lower Berth vs Upper Berth vs Side Lower in 3-Tier AC?")}
          className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-left transition shadow-2xs group"
        >
          <div className="text-xs font-bold text-[#005288] group-hover:text-[#F15A24] transition">💺 Coach Berth Guide</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Pros and cons of each seat layout & window</div>
        </button>
      </div>

    </div>
  );
};
