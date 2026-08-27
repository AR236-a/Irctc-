import React, { useState, useEffect } from 'react';
import {
  UserProfile,
  Train,
  Station,
  QuotaType,
  CoachClass,
  SeatInfo,
  Passenger,
  PaymentDetails,
  BookedTicket,
  SeatAlert,
  SavedMasterPassenger
} from './types';
import {
  POPULAR_STATIONS,
  INITIAL_TRAINS,
  DEMO_USERS,
  SAVED_MASTER_PASSENGERS_SAMPLE,
  COACHES_MAP,
  INITIAL_ALERTS
} from './data/trainsData';
import { generateTrainsForAnyRoute } from './data/allIndianStations';

// Subcomponents
import { LoginScreen } from './components/LoginScreen';
import { HeaderNavbar } from './components/HeaderNavbar';
import { TicketSearch } from './components/TicketSearch';
import { TrainList } from './components/TrainList';
import { InteractiveCoachSeatMap } from './components/InteractiveCoachSeatMap';
import { PassengerDetailsForm } from './components/PassengerDetailsForm';
import { PaymentModal } from './components/PaymentModal';
import { BookingConfirmationTicket } from './components/BookingConfirmationTicket';
import { LiveTrainTracker } from './components/LiveTrainTracker';
import { PnrStatusTracker } from './components/PnrStatusTracker';
import { DynamicPricingAlertsView } from './components/DynamicPricingAlertsView';
import { OfflineWalletView } from './components/OfflineWalletView';
import { RailSaathiAi } from './components/RailSaathiAi';
import { Bell, CheckCircle2, Zap, X, ShieldAlert, AlertCircle, Bot } from 'lucide-react';

export default function App() {
  // Authentication state - Starts with login screen as requested
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(true);

  // Navigation tab state
  const [activeTab, setActiveTab] = useState<'BOOKING' | 'LIVE_TRACK' | 'PNR_STATUS' | 'DYNAMIC_PRICING' | 'OFFLINE_WALLET' | 'RAIL_SAATHI'>('BOOKING');

  // Booking Flow State
  const [fromStation, setFromStation] = useState<Station>(POPULAR_STATIONS[0]); // NDLS
  const [toStation, setToStation] = useState<Station>(POPULAR_STATIONS[4]); // BSB Varanasi
  const [journeyDate, setJourneyDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedQuota, setSelectedQuota] = useState<QuotaType>('GN');
  const [selectedClassFilter, setSelectedClassFilter] = useState<CoachClass | 'ALL'>('ALL');
  const [availableOnly, setAvailableOnly] = useState<boolean>(false);
  const [searchedTrains, setSearchedTrains] = useState<Train[]>(INITIAL_TRAINS);

  // Active Booking in progress
  const [selectedTrainForBooking, setSelectedTrainForBooking] = useState<Train | null>(null);
  const [selectedClassForBooking, setSelectedClassForBooking] = useState<CoachClass>('CC');
  const [selectedFareForBooking, setSelectedFareForBooking] = useState<number>(1750);
  const [selectedCoachName, setSelectedCoachName] = useState<string>('C1');
  const [selectedSeats, setSelectedSeats] = useState<SeatInfo[]>([]);

  // Modals & Subviews
  const [showSeatMapModal, setShowSeatMapModal] = useState<boolean>(false);
  const [showPassengerForm, setShowPassengerForm] = useState<boolean>(false);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [confirmedTicket, setConfirmedTicket] = useState<BookedTicket | null>(null);

  // Pending checkout parameters
  const [pendingPassengers, setPendingPassengers] = useState<Passenger[]>([]);
  const [pendingTotalAmount, setPendingTotalAmount] = useState<number>(0);

  // Offline Travel Storage
  const [offlineTickets, setOfflineTickets] = useState<BookedTicket[]>(() => {
    try {
      const saved = localStorage.getItem('irctc_offline_tickets');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    // Seed with 1 initial sample ticket
    return [
      {
        id: 'sample_ticket_1',
        pnrNumber: '8492019482',
        trainNumber: '22436',
        trainName: 'Vande Bharat Express',
        fromStation: POPULAR_STATIONS[0],
        toStation: POPULAR_STATIONS[4],
        departureTime: '06:00 AM',
        arrivalTime: '02:00 PM',
        journeyDate: '2026-08-27',
        duration: '8h 00m',
        coachClass: 'CC',
        quota: 'GN',
        passengers: [
          {
            id: 'p1',
            fullName: 'Rahul Sharma',
            age: 32,
            gender: 'MALE',
            berthPreference: 'WS',
            foodPreference: 'VEG',
            allocatedCoach: 'C2',
            allocatedSeat: 23,
            allocatedBerth: 'WS',
            bookingStatus: 'CNF',
            currentStatus: 'CNF / C2-23 / Window'
          }
        ],
        totalFare: 1750,
        bookingTimestamp: new Date().toISOString(),
        paymentStatus: 'COMPLETED',
        paymentMethod: 'IRCTC_E_WALLET',
        transactionId: 'TXN_IRCTC_99214',
        offlineSaved: true,
        offlineAccessCode: 'PASS-8492-OFFLINE',
        qrDataUrl: 'IRCTC:PNR:8492019482:NDLS-BSB:22436:C2-23'
      }
    ];
  });

  // Dynamic Seat Alerts State
  const [activeAlerts, setActiveAlerts] = useState<SeatAlert[]>(() => {
    try {
      const saved = localStorage.getItem('irctc_seat_alerts');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_ALERTS;
  });

  // Master Passenger List
  const [savedMasterPassengers, setSavedMasterPassengers] = useState<SavedMasterPassenger[]>(SAVED_MASTER_PASSENGERS_SAMPLE);

  // Offline Mode Toggle (Zero Network simulation)
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);

  // Live Toast Notifications
  const [liveToast, setLiveToast] = useState<{ title: string; message: string; type: 'ALERT' | 'SUCCESS' | 'INFO' } | null>(null);

  // Persist offline tickets
  useEffect(() => {
    try {
      localStorage.setItem('irctc_offline_tickets', JSON.stringify(offlineTickets));
    } catch (e) {
      console.error(e);
    }
  }, [offlineTickets]);

  // Persist alerts
  useEffect(() => {
    try {
      localStorage.setItem('irctc_seat_alerts', JSON.stringify(activeAlerts));
    } catch (e) {
      console.error(e);
    }
  }, [activeAlerts]);

  // Real-time Dynamic Pricing Simulation interval (every 25 seconds)
  useEffect(() => {
    const pricingInterval = setInterval(() => {
      setSearchedTrains(prevTrains => {
        return prevTrains.map(train => {
          const updatedClasses = train.classes.map(cls => {
            // Dynamic surge probability
            const delta = Math.random() > 0.5 ? 50 : -30;
            const newSurge = Math.max(0, cls.dynamicSurge + delta);
            const newFare = cls.baseFare + newSurge;
            return {
              ...cls,
              dynamicSurge: newSurge,
              currentFare: newFare,
              lastUpdated: 'Just now'
            };
          });
          return { ...train, classes: updatedClasses };
        });
      });
    }, 25000);

    return () => clearInterval(pricingInterval);
  }, []);

  const triggerToast = (title: string, message: string, type: 'ALERT' | 'SUCCESS' | 'INFO' = 'INFO') => {
    setLiveToast({ title, message, type });
    setTimeout(() => {
      setLiveToast(null);
    }, 6000);
  };

  // Filter & Search Trains
  const handleSearchTrains = () => {
    // If offline mode is enabled, show cached routes only
    if (isOfflineMode) {
      triggerToast(
        'Offline Route Search',
        'Viewing cached Indian Railways train schedules and offline travel information.',
        'INFO'
      );
    }

    // 1. Check if we have predefined trains matching exactly
    const directMatches = INITIAL_TRAINS.filter(train => {
      const matchOrigin = train.fromStation.code.toUpperCase() === fromStation.code.toUpperCase() ||
        train.halts.some(h => h.stationCode.toUpperCase() === fromStation.code.toUpperCase());
      const matchDest = train.toStation.code.toUpperCase() === toStation.code.toUpperCase() ||
        train.halts.some(h => h.stationCode.toUpperCase() === toStation.code.toUpperCase());
      return matchOrigin && matchDest;
    });

    let results: Train[] = [];
    if (directMatches.length > 0) {
      results = directMatches;
    } else {
      // Dynamic generation for any station in India!
      results = generateTrainsForAnyRoute(fromStation, toStation, selectedQuota, journeyDate);
    }

    // Apply class & availability filters
    let filtered = results;
    if (availableOnly) {
      filtered = filtered.filter(train => train.classes.some(c => c.status === 'AVAILABLE'));
    }
    if (selectedClassFilter !== 'ALL') {
      filtered = filtered.filter(train => train.classes.some(c => c.coachClass === selectedClassFilter));
    }

    if (filtered.length === 0) {
      // Fallback to all generated trains for this route
      setSearchedTrains(results);
      triggerToast(
        'Classes Broadened',
        `Direct trains found for ${fromStation.code} ➔ ${toStation.code}. Displaying all available coach types.`,
        'INFO'
      );
    } else {
      setSearchedTrains(filtered);
      triggerToast(
        'Direct Trains Found',
        `Found ${filtered.length} trains connecting ${fromStation.name} (${fromStation.code}) to ${toStation.name} (${toStation.code})`,
        'SUCCESS'
      );
    }
  };

  // Handle seat map open
  const handleOpenSeatMap = (train: Train, coachClass: CoachClass, fare: number) => {
    setSelectedTrainForBooking(train);
    setSelectedClassForBooking(coachClass);
    setSelectedFareForBooking(fare);
    const coaches = COACHES_MAP[coachClass] || [`${coachClass}1`];
    setSelectedCoachName(coaches[0]);
    setSelectedSeats([]);
    setShowSeatMapModal(true);
  };

  // Handle seat toggle in seat map
  const handleToggleSeat = (seat: SeatInfo) => {
    setSelectedSeats(prev => {
      const exists = prev.some(s => s.seatNumber === seat.seatNumber && s.coachName === seat.coachName);
      if (exists) {
        return prev.filter(s => !(s.seatNumber === seat.seatNumber && s.coachName === seat.coachName));
      } else {
        if (prev.length >= 6) {
          triggerToast('Maximum Seat Limit', 'You can select up to 6 seats per booking transaction.', 'ALERT');
          return prev;
        }
        return [...prev, seat];
      }
    });
  };

  // Confirm seat selection and proceed to passenger details
  const handleConfirmSeatsFromMap = () => {
    setShowSeatMapModal(false);
    setShowPassengerForm(true);
  };

  // Quick book bypass for rapid checkout
  const handleQuickBook = (train: Train, coachClass: CoachClass, fare: number) => {
    setSelectedTrainForBooking(train);
    setSelectedClassForBooking(coachClass);
    setSelectedFareForBooking(fare);
    const coaches = COACHES_MAP[coachClass] || [`${coachClass}1`];
    setSelectedCoachName(coaches[0]);
    setSelectedSeats([]);
    setShowPassengerForm(true);
  };

  // Proceed from passenger form to payment modal
  const handleProceedToPayment = (
    passengers: Passenger[],
    insuranceOpted: boolean,
    autoUpgrade: boolean,
    bookOnlyIfConfirm: boolean,
    totalAmount: number
  ) => {
    setPendingPassengers(passengers);
    setPendingTotalAmount(totalAmount);
    setShowPaymentModal(true);
  };

  // Complete Payment & Generate PNR / E-Ticket
  const handlePaymentSuccess = (details: PaymentDetails) => {
    if (!selectedTrainForBooking) return;

    // Generate random 10-digit Indian Railways PNR
    const randomPnr = `${Math.floor(100 + Math.random() * 900)}${Math.floor(1000000 + Math.random() * 9000000)}`;

    const newBookedTicket: BookedTicket = {
      id: `ticket_${Date.now()}`,
      pnrNumber: randomPnr,
      trainNumber: selectedTrainForBooking.trainNumber,
      trainName: selectedTrainForBooking.trainName,
      fromStation: selectedTrainForBooking.fromStation,
      toStation: selectedTrainForBooking.toStation,
      departureTime: selectedTrainForBooking.departureTime,
      arrivalTime: selectedTrainForBooking.arrivalTime,
      journeyDate: journeyDate,
      duration: selectedTrainForBooking.duration,
      coachClass: selectedClassForBooking,
      quota: selectedQuota,
      passengers: pendingPassengers.map((p, idx) => {
        const coach = selectedSeats[idx]?.coachName || `${selectedClassForBooking}1`;
        const seat = selectedSeats[idx]?.seatNumber || (20 + idx);
        const berth = selectedSeats[idx]?.berthType || p.berthPreference;
        return {
          ...p,
          allocatedCoach: coach,
          allocatedSeat: seat,
          allocatedBerth: berth,
          bookingStatus: 'CNF',
          currentStatus: `CNF / ${coach}-${seat} / ${berth}`
        };
      }),
      payment: details,
      transactionId: details.transactionId,
      platformNumber: '1',
      chartStatus: 'CHART_PREPARED',
      bookingDate: journeyDate,
      bookingTimestamp: Date.now(),
      coachPosition: 'Engine ➔ [C1] ➔ [C2] ➔ [C3] ➔ [C4 (YOUR COACH)] ➔ Guard',
      isTatkal: selectedQuota === 'TQ' || selectedQuota === 'PT',
      isSavedOffline: true
    };

    // Save to state and offline storage
    setOfflineTickets(prev => [newBookedTicket, ...prev]);
    setConfirmedTicket(newBookedTicket);
    setShowPaymentModal(false);
    setShowPassengerForm(false);

    // If payment was from wallet, deduct balance
    if (details.method === 'E_WALLET' && currentUser) {
      setCurrentUser({
        ...currentUser,
        walletBalance: Math.max(0, currentUser.walletBalance - pendingTotalAmount)
      });
    }

    triggerToast(
      'Ticket Booked & Confirmed!',
      `PNR: ${randomPnr} generated. Boarding pass saved to your offline wallet.`,
      'SUCCESS'
    );
  };

  // Dynamic Seat Availability Alerts
  const handleAddAlert = (alertData: Omit<SeatAlert, 'id' | 'createdAt' | 'isActive'>) => {
    const newAlert: SeatAlert = {
      ...alertData,
      id: `alert_${Date.now()}`,
      createdAt: 'Just now',
      isActive: true
    };
    setActiveAlerts(prev => [newAlert, ...prev]);
    triggerToast(
      'Availability Alert Created',
      `Monitoring seat availability and flexi-fare drops for ${alertData.trainName} (${alertData.coachClass}).`,
      'ALERT'
    );
  };

  const handleRemoveAlert = (alertId: string) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== alertId));
    triggerToast('Alert Removed', 'Seat alert tracking dismissed.', 'INFO');
  };

  // Simulate seat alert push notification
  const handleTriggerSimulatedAlert = (alert?: SeatAlert) => {
    const targetAlert = alert || activeAlerts[0] || {
      coachClass: '3A',
      trainNumber: '22436',
      trainName: 'Vande Bharat Express'
    };
    triggerToast(
      '⚡ DYNAMIC SEAT ALERT FIRED!',
      `3 Seats just opened in ${targetAlert.coachClass} for Train ${targetAlert.trainNumber} (${targetAlert.trainName}). Instant Tatkal / CNF booking open!`,
      'ALERT'
    );
  };

  const handleRemoveOfflineTicket = (ticketId: string) => {
    setOfflineTickets(prev => prev.filter(t => t.id !== ticketId));
    triggerToast('Removed', 'Ticket removed from offline storage.', 'INFO');
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-slate-800 font-sans flex flex-col">
      
      {/* Global Live Toast Notification */}
      {liveToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-white border-l-4 border-[#F15A24] rounded-xl p-4 shadow-xl flex items-start gap-3 animate-in slide-in-from-bottom-5 border border-slate-200">
          <div className="p-2 rounded-lg bg-orange-50 text-[#F15A24] shrink-0">
            {liveToast.type === 'ALERT' ? <Zap className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
          </div>
          <div className="flex-1 text-xs">
            <div className="font-bold text-slate-900 text-sm">{liveToast.title}</div>
            <div className="text-slate-600 mt-0.5 leading-relaxed">{liveToast.message}</div>
          </div>
          <button
            type="button"
            onClick={() => setLiveToast(null)}
            className="text-slate-400 hover:text-slate-700 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Login Screen Gate Modal / Overlay */}
      {showLoginModal && !currentUser && (
        <LoginScreen
          onLoginSuccess={(user) => {
            setCurrentUser(user);
            setShowLoginModal(false);
            triggerToast('Welcome to IRCTC RailConnect', `Logged in as ${user.fullName}. Aadhaar verified with e-Wallet ready.`, 'SUCCESS');
          }}
          onContinueAsGuest={() => {
            // Guest mode
            setCurrentUser({
              username: 'guest_rail_user',
              fullName: 'Guest Passenger',
              email: 'guest@irctc.co.in',
              mobile: '+91 98765 43210',
              walletBalance: 2500.0,
              savedPassengers: [],
              seatAlerts: [],
              isLoggedIn: true,
              mPinSet: true,
              aadhaarVerified: true
            });
            setShowLoginModal(false);
          }}
        />
      )}

      {/* Top Header Navbar */}
      <HeaderNavbar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setConfirmedTicket(null);
          setShowPassengerForm(false);
        }}
        user={currentUser}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={() => {
          setCurrentUser(null);
          setShowLoginModal(true);
        }}
        isOfflineMode={isOfflineMode}
        onToggleOfflineMode={() => {
          setIsOfflineMode(!isOfflineMode);
          triggerToast(
            !isOfflineMode ? 'Offline Mode Active' : 'Online Mode Restored',
            !isOfflineMode ? 'Zero network simulated. Cached tickets and station helplines available.' : 'Connected to live IRCTC PRS servers.',
            'INFO'
          );
        }}
        unreadAlertsCount={activeAlerts.length}
        onOpenAlertsModal={() => setActiveTab('DYNAMIC_PRICING')}
        offlineTicketsCount={offlineTickets.length}
      />

      {/* Main App Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6">
        
        {/* TAB 1: TICKET BOOKING & SEAT SELECTION */}
        {activeTab === 'BOOKING' && (
          <div className="space-y-6">
            
            {confirmedTicket ? (
              /* View Confirmed ERS Slip */
              <BookingConfirmationTicket
                ticket={confirmedTicket}
                onSaveOffline={() => {
                  if (!offlineTickets.some(t => t.id === confirmedTicket.id)) {
                    setOfflineTickets([confirmedTicket, ...offlineTickets]);
                  }
                }}
                onGoToLiveTrack={() => setActiveTab('LIVE_TRACK')}
                onGoToHome={() => {
                  setConfirmedTicket(null);
                  setShowPassengerForm(false);
                }}
              />
            ) : showPassengerForm && selectedTrainForBooking ? (
              /* View Passenger Details & Checkout */
              <PassengerDetailsForm
                train={selectedTrainForBooking}
                coachClass={selectedClassForBooking}
                quota={selectedQuota}
                selectedSeats={selectedSeats}
                savedMasterPassengers={savedMasterPassengers}
                onBack={() => setShowPassengerForm(false)}
                onProceedToPayment={handleProceedToPayment}
                baseFare={selectedFareForBooking}
              />
            ) : (
              /* Normal Search & Train Results */
              <>
                <TicketSearch
                  fromStation={fromStation}
                  toStation={toStation}
                  onFromStationChange={setFromStation}
                  onToStationChange={setToStation}
                  journeyDate={journeyDate}
                  onJourneyDateChange={setJourneyDate}
                  selectedQuota={selectedQuota}
                  onQuotaChange={setSelectedQuota}
                  selectedClass={selectedClassFilter}
                  onClassChange={setSelectedClassFilter}
                  availableOnly={availableOnly}
                  onToggleAvailableOnly={() => setAvailableOnly(!availableOnly)}
                  onSearchTrains={handleSearchTrains}
                />

                <TrainList
                  trains={searchedTrains}
                  selectedQuota={selectedQuota}
                  selectedClassFilter={selectedClassFilter}
                  onOpenSeatMap={handleOpenSeatMap}
                  onQuickBook={handleQuickBook}
                  onSetSeatAlert={(train, coachClass) => {
                    handleAddAlert({
                      trainNumber: train.trainNumber,
                      trainName: train.trainName,
                      coachClass: coachClass,
                      quota: selectedQuota,
                      journeyDate: journeyDate,
                      fromStationCode: train.fromStation.code,
                      toStationCode: train.toStation.code,
                      thresholdSeats: 1
                    });
                  }}
                  journeyDate={journeyDate}
                />
              </>
            )}
          </div>
        )}

        {/* TAB 2: LIVE TRAIN STATUS (WHERE IS MY TRAIN) */}
        {activeTab === 'LIVE_TRACK' && (
          <LiveTrainTracker
            initialTrainNumber={selectedTrainForBooking?.trainNumber || '22436'}
            isOfflineMode={isOfflineMode}
          />
        )}

        {/* TAB 3: PNR STATUS TRACKER */}
        {activeTab === 'PNR_STATUS' && (
          <PnrStatusTracker offlineTickets={offlineTickets} />
        )}

        {/* TAB 4: DYNAMIC PRICING & SEAT ALERTS */}
        {activeTab === 'DYNAMIC_PRICING' && (
          <DynamicPricingAlertsView
            alerts={activeAlerts}
            onAddAlert={handleAddAlert}
            onRemoveAlert={handleRemoveAlert}
            onTriggerSimulatedAlert={handleTriggerSimulatedAlert}
            onBookFromAlert={(trainNumber, coachClass) => {
              const train = INITIAL_TRAINS.find(t => t.trainNumber === trainNumber) || INITIAL_TRAINS[0];
              const cls = train.classes.find(c => c.coachClass === coachClass) || train.classes[0];
              setActiveTab('BOOKING');
              handleOpenSeatMap(train, coachClass, cls.currentFare);
            }}
          />
        )}

        {/* TAB 5: OFFLINE WALLET & BOARDING PASSES */}
        {activeTab === 'OFFLINE_WALLET' && (
          <OfflineWalletView
            offlineTickets={offlineTickets}
            onRemoveOfflineTicket={handleRemoveOfflineTicket}
            onViewTicket={(ticket) => {
              setConfirmedTicket(ticket);
              setActiveTab('BOOKING');
            }}
            isOfflineMode={isOfflineMode}
            onToggleOfflineMode={() => setIsOfflineMode(!isOfflineMode)}
          />
        )}

        {/* TAB 6: RAIL SAATHI AI (GEMINI 3.7) */}
        {activeTab === 'RAIL_SAATHI' && (
          <RailSaathiAi
            currentTrain={selectedTrainForBooking}
            fromStationCode={fromStation.code}
            toStationCode={toStation.code}
            journeyDate={journeyDate}
            selectedQuota={selectedQuota}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}
      </main>

      {/* Floating Rail Saathi Quick Launcher Widget Button (Available on any screen) */}
      {activeTab !== 'RAIL_SAATHI' && (
        <button
          id="btn-floating-rail-saathi"
          type="button"
          onClick={() => setActiveTab('RAIL_SAATHI')}
          title="Open Rail Saathi AI Assistant"
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-[#005288] to-[#00365c] hover:from-[#00416d] hover:to-[#002847] text-white p-3.5 rounded-full shadow-2xl border-2 border-amber-400 flex items-center gap-2 group transition-all duration-300 hover:scale-105"
        >
          <Bot className="w-5 h-5 text-amber-300" />
          <span className="hidden sm:inline text-xs font-bold text-white tracking-wide pr-1">
            Rail Saathi AI
          </span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping"></span>
        </button>
      )}

      {/* Interactive Coach Seat Map Modal */}
      {showSeatMapModal && selectedTrainForBooking && (
        <InteractiveCoachSeatMap
          trainNumber={selectedTrainForBooking.trainNumber}
          trainName={selectedTrainForBooking.trainName}
          coachClass={selectedClassForBooking}
          coachName={selectedCoachName}
          allCoachesInClass={COACHES_MAP[selectedClassForBooking] || [`${selectedClassForBooking}1`]}
          onCoachChange={setSelectedCoachName}
          selectedSeats={selectedSeats}
          onToggleSeat={handleToggleSeat}
          maxSeats={6}
          onConfirmSelection={handleConfirmSeatsFromMap}
          onClose={() => setShowSeatMapModal(false)}
          currentFare={selectedFareForBooking}
          isTatkal={selectedQuota === 'TQ' || selectedQuota === 'PT'}
        />
      )}

      {/* Multi-Option Secure Payment Modal */}
      {showPaymentModal && selectedTrainForBooking && (
        <PaymentModal
          totalAmount={pendingTotalAmount}
          user={currentUser}
          onPaymentSuccess={handlePaymentSuccess}
          onClose={() => setShowPaymentModal(false)}
          trainName={selectedTrainForBooking.trainName}
          trainNumber={selectedTrainForBooking.trainNumber}
          isTatkal={selectedQuota === 'TQ' || selectedQuota === 'PT'}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 md:px-8 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="text-left">
            <span className="font-bold text-[#005288]">IRCTC RailConnect SuperApp</span> • Indian Railway Catering and Tourism Corporation Ltd.
            <div className="text-[11px] text-slate-400">CRIS & Ministry of Railways Govt. of India Enterprise</div>
          </div>

          <div className="flex items-center gap-4 text-slate-500 text-xs">
            <span>Dynamic Flexi-Fare Matrix Active</span>
            <span>•</span>
            <span>256-Bit SSL Secure Gateway</span>
            <span>•</span>
            <span className="text-emerald-600 font-mono font-bold">Server Status: Normal (100%)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
