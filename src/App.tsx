import React, { useState, useEffect, useCallback, useRef } from 'react';
import { computeRouteSegment, RouteSegmentDetails } from './utils/segmentRoute';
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
import {
  generateTrainsForAnyRoute,
  getCustomStations,
  mergeCloudCustomStations
} from './data/allIndianStations';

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
import { PersonalisedRecommendationsBar } from './components/PersonalisedRecommendationsBar';
import { AiTravelItineraryGenerator } from './components/AiTravelItineraryGenerator';
import { RailwayFaqAssistant } from './components/RailwayFaqAssistant';
import {
  auth,
  onAuthStateChanged,
  FirebaseUser,
  isVerifiedCloudUser,
  signInWithGoogleDetailed,
  signOutFirebaseUser,
  ensureUserProfileInCloud,
  subscribeUserProfile,
  subscribeBookedTickets,
  subscribeSeatAlerts,
  subscribeMasterPassengers,
  subscribeCustomStations,
  subscribePublicLiveTrainStates,
  bookTicketWithRealTimeTransaction,
  deleteTicketFromCloud,
  createSeatAlertInCloud,
  updateSeatAlertStatusInCloud,
  deleteSeatAlertFromCloud,
  topUpWalletInCloud,
  importLocalGuestDataToCloud
} from './firebase';
import { Bell, CheckCircle2, Zap, X, ShieldAlert, AlertCircle, Bot, CloudUpload } from 'lucide-react';

export default function App() {
  // Authentication state - Starts with login screen as requested
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(true);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [showImportBanner, setShowImportBanner] = useState<boolean>(false);
  const [isImportingCloud, setIsImportingCloud] = useState<boolean>(false);
  const [isGoogleAuthLoading, setIsGoogleAuthLoading] = useState<boolean>(false);
  const [itineraryFocusedTrain, setItineraryFocusedTrain] = useState<Train | null>(null);
  const [liveTrackTrainNo, setLiveTrackTrainNo] = useState<string>('22436');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
      setAuthReady(true);
      if (isVerifiedCloudUser(fbUser)) {
        setCurrentUser((prev) => {
          const isSameGoogleUser = prev?.authProvider === 'GOOGLE' && prev?.firebaseUid === fbUser.uid;
          if (isSameGoogleUser) {
            return {
              ...prev,
              fullName: fbUser.displayName || prev.fullName,
              email: fbUser.email || prev.email,
              photoURL: fbUser.photoURL || prev.photoURL || null,
            };
          }
          return {
            username: fbUser.email?.split('@')[0] || 'google_rail_user',
            fullName: fbUser.displayName || 'IRCTC Passenger',
            email: fbUser.email || '',
            mobile: '',
            isLoggedIn: true,
            mPinSet: false,
            walletBalance: 5000.0,
            aadhaarVerified: false,
            savedPassengers: [],
            seatAlerts: [],
            photoURL: fbUser.photoURL || null,
            authProvider: 'GOOGLE',
            firebaseUid: fbUser.uid,
          };
        });
        setShowLoginModal(false);
      }
    });
    return () => unsubscribe();
  }, []);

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
  const [bookingBoardingCode, setBookingBoardingCode] = useState<string>('');
  const [bookingDestinationCode, setBookingDestinationCode] = useState<string>('');
  const [pendingSegment, setPendingSegment] = useState<RouteSegmentDetails | null>(null);
  const hasMountedRouteRef = useRef<boolean>(false);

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
        payment: {
          method: 'E_WALLET',
          transactionId: 'TXN_IRCTC_99214',
          paymentTime: '2026-08-26 09:15 AM IST',
          status: 'SUCCESS',
          amount: 1649,
          convenienceFee: 17.7,
          travelInsuranceFee: 0.45,
          gstAmount: 82.85,
          totalPaid: 1750
        },
        transactionId: 'TXN_IRCTC_99214',
        platformNumber: '16',
        chartStatus: 'CHART_PREPARED',
        bookingDate: '2026-08-26',
        bookingTimestamp: Date.parse('2026-08-26T09:15:00+05:30') || Date.now(),
        coachPosition: 'Engine ➔ [C1] ➔ [C2 (YOUR COACH)] ➔ [C3] ➔ [C4] ➔ Guard',
        isTatkal: false,
        isSavedOffline: true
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

  const isLiveCloudActive = authReady && isVerifiedCloudUser(firebaseUser) && !isOfflineMode;
  const cloudSyncMode: 'LOCAL' | 'LIVE' | 'OFFLINE' = isOfflineMode
    ? 'OFFLINE'
    : isLiveCloudActive
    ? 'LIVE'
    : 'LOCAL';

  // Ensure cloud profile doc & attach bounded real-time Firestore listeners
  useEffect(() => {
    if (!isLiveCloudActive || !firebaseUser) {
      setShowImportBanner(false);
      return;
    }

    const uid = firebaseUser.uid;
    const importDismissedKey = `irctc_cloud_imported_${uid}`;
    if (!localStorage.getItem(importDismissedKey)) {
      const hasLocalItems = offlineTickets.length > 0 || activeAlerts.length > 0 || getCustomStations().length > 0;
      if (hasLocalItems) {
        setShowImportBanner(true);
      }
    }

    ensureUserProfileInCloud(
      currentUser || {
        username: firebaseUser.email?.split('@')[0] || 'irctc_cloud_user',
        fullName: firebaseUser.displayName || 'IRCTC Cloud Passenger',
        email: firebaseUser.email || 'passenger@irctc.co.in',
        mobile: '+91 98765 43210',
        walletBalance: 5000.0,
        aadhaarVerified: true,
      }
    ).catch(() => {});

    const unsubProfile = subscribeUserProfile(
      uid,
      (cloudProfile) => {
        setCurrentUser((prev) => ({
          username: cloudProfile.username || prev?.username || firebaseUser.email?.split('@')[0] || 'google_rail_user',
          fullName: cloudProfile.fullName || firebaseUser.displayName || prev?.fullName || 'IRCTC Passenger',
          email: firebaseUser.email || prev?.email || '',
          mobile: cloudProfile.mobile || prev?.mobile || '',
          isLoggedIn: true,
          mPinSet: false,
          walletBalance: cloudProfile.walletBalance,
          aadhaarVerified: Boolean(cloudProfile.aadhaarVerified),
          savedPassengers: prev?.savedPassengers || [],
          seatAlerts: prev?.seatAlerts || [],
          photoURL: firebaseUser.photoURL || prev?.photoURL || null,
          authProvider: 'GOOGLE',
          firebaseUid: firebaseUser.uid,
        }));
      },
      () => {}
    );

    const unsubTickets = subscribeBookedTickets(
      uid,
      (cloudTickets) => {
        if (cloudTickets.length > 0) {
          setOfflineTickets(cloudTickets);
        }
      },
      () => {}
    );

    const unsubAlerts = subscribeSeatAlerts(
      uid,
      (cloudAlerts) => {
        setActiveAlerts(cloudAlerts);
      },
      () => {}
    );

    const unsubPassengers = subscribeMasterPassengers(
      uid,
      (cloudPassengers) => {
        if (cloudPassengers.length > 0) {
          setSavedMasterPassengers(cloudPassengers);
        }
      },
      () => {}
    );

    const unsubStations = subscribeCustomStations(
      uid,
      (cloudStations) => {
        if (cloudStations.length > 0) {
          mergeCloudCustomStations(cloudStations);
        }
      },
      () => {}
    );

    const unsubLiveTrains = subscribePublicLiveTrainStates(
      (statesMap) => {
        setSearchedTrains((prevTrains) =>
          prevTrains.map((train) => {
            const live = statesMap[train.trainNumber];
            if (!live) return train;
            return {
              ...train,
              classes: train.classes.map((cls) => ({
                ...cls,
                dynamicSurge: Math.max(0, live.dynamicSurgeInr),
                currentFare: cls.baseFare + Math.max(0, live.dynamicSurgeInr),
                lastUpdated: live.lastUpdatedLabel,
              })),
            };
          })
        );
      },
      () => {}
    );

    return () => {
      unsubProfile();
      unsubTickets();
      unsubAlerts();
      unsubPassengers();
      unsubStations();
      unsubLiveTrains();
    };
  }, [isLiveCloudActive, firebaseUser?.uid]);

  const triggerToast = (title: string, message: string, type: 'ALERT' | 'SUCCESS' | 'INFO' = 'INFO') => {
    setLiveToast({ title, message, type });
    setTimeout(() => {
      setLiveToast(null);
    }, 6000);
  };

  const computeFilteredRouteTrains = useCallback(
    (
      origin: Station,
      dest: Station,
      quota: QuotaType,
      date: string,
      classFilter: CoachClass | 'ALL',
      onlyAvailable: boolean
    ): { results: Train[]; filtered: Train[]; broadened: boolean } => {
      const results = generateTrainsForAnyRoute(origin, dest, quota, date);
      let filtered = results;
      if (onlyAvailable) {
        filtered = filtered.filter((train) => train.classes.some((c) => c.status === 'AVAILABLE'));
      }
      if (classFilter !== 'ALL') {
        filtered = filtered.filter((train) => train.classes.some((c) => c.coachClass === classFilter));
      }
      if (filtered.length === 0) {
        return { results, filtered: results, broadened: true };
      }
      return { results, filtered, broadened: false };
    },
    []
  );

  // Safe Origin/Destination updaters with automatic same-station swap
  const handleFromStationChange = useCallback(
    (nextFrom: Station) => {
      if (nextFrom.code.toUpperCase() === toStation.code.toUpperCase()) {
        const previousFrom = fromStation;
        setFromStation(nextFrom);
        setToStation(previousFrom);
        triggerToast(
          'Stations Swapped',
          `Origin and destination matched, so your route is now ${nextFrom.code} ➔ ${previousFrom.code}.`,
          'INFO'
        );
        return;
      }
      setFromStation(nextFrom);
    },
    [fromStation, toStation]
  );

  const handleToStationChange = useCallback(
    (nextTo: Station) => {
      if (nextTo.code.toUpperCase() === fromStation.code.toUpperCase()) {
        const previousTo = toStation;
        setToStation(nextTo);
        setFromStation(previousTo);
        triggerToast(
          'Stations Swapped',
          `Origin and destination matched, so your route is now ${previousTo.code} ➔ ${nextTo.code}.`,
          'INFO'
        );
        return;
      }
      setToStation(nextTo);
    },
    [fromStation, toStation]
  );

  const handleSwapStations = useCallback(() => {
    setFromStation(toStation);
    setToStation(fromStation);
  }, [fromStation, toStation]);

  // Automatically refresh train list whenever Origin, Destination, date, quota, or filters change
  useEffect(() => {
    if (fromStation.code.toUpperCase() === toStation.code.toUpperCase()) return;
    const { filtered } = computeFilteredRouteTrains(
      fromStation,
      toStation,
      selectedQuota,
      journeyDate,
      selectedClassFilter,
      availableOnly
    );
    setSearchedTrains(filtered);
    if (!hasMountedRouteRef.current) {
      hasMountedRouteRef.current = true;
    }
  }, [
    fromStation.code,
    toStation.code,
    journeyDate,
    selectedQuota,
    selectedClassFilter,
    availableOnly,
    computeFilteredRouteTrains
  ]);

  // Filter & Search Trains (explicit button click also scrolls smoothly to results)
  const handleSearchTrains = () => {
    if (isOfflineMode) {
      triggerToast(
        'Offline Route Search',
        'Viewing cached Indian Railways train schedules and offline travel information.',
        'INFO'
      );
    }

    const { filtered, broadened } = computeFilteredRouteTrains(
      fromStation,
      toStation,
      selectedQuota,
      journeyDate,
      selectedClassFilter,
      availableOnly
    );
    setSearchedTrains(filtered);

    if (broadened) {
      triggerToast(
        'Classes Broadened',
        `Direct trains found for ${fromStation.code} ➔ ${toStation.code}. Displaying all available coach types.`,
        'INFO'
      );
    } else {
      triggerToast(
        'Direct Trains Found',
        `Found ${filtered.length} trains connecting ${fromStation.name} (${fromStation.code}) to ${toStation.name} (${toStation.code})`,
        'SUCCESS'
      );
    }

    requestAnimationFrame(() => {
      document.getElementById('trainlist-inline-route-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  // Handle seat map open
  const handleOpenSeatMap = (train: Train, coachClass: CoachClass, fare: number) => {
    setSelectedTrainForBooking(train);
    setSelectedClassForBooking(coachClass);
    setSelectedFareForBooking(fare);
    setBookingBoardingCode(train.fromStation.code);
    setBookingDestinationCode(train.toStation.code);
    setPendingSegment(null);
    const coaches = COACHES_MAP[coachClass] || [`${coachClass}1`];
    setSelectedCoachName(coaches[0]);
    setSelectedSeats([]);
    setShowSeatMapModal(true);
  };

  const handleJumpToRouteEditor = () => {
    setShowSeatMapModal(false);
    setShowPassengerForm(false);
    setConfirmedTicket(null);
    setActiveTab('BOOKING');
    setTimeout(() => {
      const target =
        document.getElementById('trainlist-inline-route-bar') ||
        document.getElementById('section-ticket-search');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  // AI Journey Planner & Recommendations automated seat-map handoff
  const handleApplyAiPlanAndOpenSeatMap = (
    originStation: Station,
    destStation: Station,
    quota: QuotaType,
    trainNumber: string,
    coachClass: CoachClass,
    estimatedFare: number
  ) => {
    setFromStation(originStation);
    setToStation(destStation);
    setSelectedQuota(quota);

    let routeTrains = INITIAL_TRAINS.filter((t) => {
      const matchOrigin =
        t.fromStation.code.toUpperCase() === originStation.code.toUpperCase() ||
        t.halts.some((h) => h.stationCode.toUpperCase() === originStation.code.toUpperCase());
      const matchDest =
        t.toStation.code.toUpperCase() === destStation.code.toUpperCase() ||
        t.halts.some((h) => h.stationCode.toUpperCase() === destStation.code.toUpperCase());
      return matchOrigin && matchDest;
    });

    if (routeTrains.length === 0) {
      routeTrains = generateTrainsForAnyRoute(originStation, destStation, quota, journeyDate);
    }

    setSearchedTrains(routeTrains);

    const targetTrain =
      routeTrains.find((t) => t.trainNumber === trainNumber) ||
      searchedTrains.find((t) => t.trainNumber === trainNumber) ||
      routeTrains[0] ||
      INITIAL_TRAINS[0];

    const matchedClassObj = targetTrain.classes.find((c) => c.coachClass === coachClass);
    const finalClass = matchedClassObj ? matchedClassObj.coachClass : (targetTrain.classes[0]?.coachClass || coachClass);
    const finalFare = matchedClassObj ? matchedClassObj.currentFare : (estimatedFare || targetTrain.classes[0]?.currentFare || 1750);

    handleOpenSeatMap(targetTrain, finalClass, finalFare);
    triggerToast(
      'AI Seat Map Opened',
      `Selected #${targetTrain.trainNumber} ${targetTrain.trainName} (${finalClass}). Choose your preferred berth below.`,
      'SUCCESS'
    );
  };

  const handleOpenSeatMapForRecommendation = (
    trainNumber: string,
    coachClass: CoachClass,
    estimatedFare: number
  ) => {
    const targetTrain =
      searchedTrains.find((t) => t.trainNumber === trainNumber) ||
      INITIAL_TRAINS.find((t) => t.trainNumber === trainNumber) ||
      searchedTrains[0] ||
      INITIAL_TRAINS[0];

    const matchedClassObj = targetTrain.classes.find((c) => c.coachClass === coachClass);
    const finalClass = matchedClassObj ? matchedClassObj.coachClass : (targetTrain.classes[0]?.coachClass || coachClass);
    const finalFare = matchedClassObj ? matchedClassObj.currentFare : (estimatedFare || 1750);

    handleOpenSeatMap(targetTrain, finalClass, finalFare);
    triggerToast(
      'Personalised Train Selected',
      `Opened Interactive Coach Seat Map for #${targetTrain.trainNumber} ${targetTrain.trainName} (${finalClass}).`,
      'SUCCESS'
    );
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
    setBookingBoardingCode(train.fromStation.code);
    setBookingDestinationCode(train.toStation.code);
    setPendingSegment(null);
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
    totalAmount: number,
    segment?: RouteSegmentDetails
  ) => {
    setPendingPassengers(passengers);
    setPendingTotalAmount(totalAmount);
    setPendingSegment(segment || null);
    setShowPaymentModal(true);
  };

  // Complete Payment & Generate PNR / E-Ticket (Atomic Firestore Transaction when online & verified)
  const handlePaymentSuccess = async (details: PaymentDetails) => {
    if (!selectedTrainForBooking) return;

    const resolvedSegment =
      pendingSegment ||
      computeRouteSegment(
        selectedTrainForBooking,
        selectedFareForBooking,
        bookingBoardingCode,
        bookingDestinationCode
      );

    const randomPnr = `${Math.floor(100 + Math.random() * 900)}${Math.floor(1000000 + Math.random() * 9000000)}`;

    const newBookedTicket: BookedTicket = {
      id: `ticket_${Date.now()}`,
      pnrNumber: randomPnr,
      trainNumber: selectedTrainForBooking.trainNumber,
      trainName: selectedTrainForBooking.trainName,
      fromStation: resolvedSegment.fromStation,
      toStation: resolvedSegment.toStation,
      departureTime: resolvedSegment.departureTime,
      arrivalTime: resolvedSegment.arrivalTime,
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

    const seatsToClaim: SeatInfo[] = selectedSeats.length > 0
      ? selectedSeats
      : newBookedTicket.passengers.map((p, idx) => ({
          id: `${p.allocatedCoach}-${p.allocatedSeat}`,
          seatNumber: p.allocatedSeat || (20 + idx),
          coachName: p.allocatedCoach || `${selectedClassForBooking}1`,
          coachClass: selectedClassForBooking,
          berthType: p.allocatedBerth || 'LB',
          status: 'SELECTED',
        }));

    let syncedToCloud = false;
    if (isLiveCloudActive) {
      try {
        const txnRes = await bookTicketWithRealTimeTransaction({
          ticket: newBookedTicket,
          selectedSeats: seatsToClaim,
          useWallet: details.method === 'E_WALLET',
          totalAmount: pendingTotalAmount,
          baseSurgeInr: 25,
        });
        syncedToCloud = txnRes.syncedToCloud;
        if (txnRes.newWalletBalance !== undefined) {
          setCurrentUser((prev) =>
            prev ? { ...prev, walletBalance: txnRes.newWalletBalance! } : prev
          );
        }
      } catch (err) {
        if (err instanceof Error && err.message.startsWith('SEAT_CONFLICT:')) {
          setShowPaymentModal(false);
          setShowPassengerForm(false);
          setShowSeatMapModal(true);
          triggerToast(
            'Live Seat Conflict Detected',
            err.message.replace('SEAT_CONFLICT:', ''),
            'ALERT'
          );
          return;
        }
        if (err instanceof Error && err.message.startsWith('WALLET_INSUFFICIENT:')) {
          triggerToast(
            'Insufficient e-Wallet Balance',
            err.message.replace('WALLET_INSUFFICIENT:', ''),
            'ALERT'
          );
          return;
        }
        console.warn('Firestore booking transaction fallback:', err);
      }
    }

    // Save locally immediately for instant UX and offline boarding pass access
    setOfflineTickets(prev => [newBookedTicket, ...prev.filter(t => t.id !== newBookedTicket.id)]);
    setConfirmedTicket(newBookedTicket);
    setShowPaymentModal(false);
    setShowPassengerForm(false);

    if (!syncedToCloud && details.method === 'E_WALLET' && currentUser) {
      setCurrentUser({
        ...currentUser,
        walletBalance: Math.max(0, currentUser.walletBalance - pendingTotalAmount)
      });
    }

    triggerToast(
      syncedToCloud ? 'Ticket Confirmed & Synced Live!' : 'Ticket Booked & Saved Offline!',
      `PNR: ${randomPnr} generated. ${syncedToCloud ? 'Seats locked in real time across devices.' : 'Boarding pass saved to offline wallet.'}`,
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
    if (isLiveCloudActive) {
      createSeatAlertInCloud(newAlert).catch(() => {});
    }
    triggerToast(
      'Availability Alert Created',
      `Monitoring seat availability and flexi-fare drops for ${alertData.trainName} (${alertData.coachClass}).`,
      'ALERT'
    );
  };

  const handleRemoveAlert = (alertId: string) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== alertId));
    if (isLiveCloudActive) {
      deleteSeatAlertFromCloud(alertId).catch(() => {});
    }
    triggerToast('Alert Removed', 'Seat alert tracking dismissed.', 'INFO');
  };

  // Trigger live alert push notification (persisted to Firestore when live)
  const handleTriggerSimulatedAlert = (alert?: SeatAlert) => {
    const targetAlert = alert || activeAlerts[0] || {
      id: '',
      coachClass: '3A' as CoachClass,
      trainNumber: '22436',
      trainName: 'Vande Bharat Express'
    };
    const msg = `3 Seats just opened in ${targetAlert.coachClass} for Train ${targetAlert.trainNumber} (${targetAlert.trainName}). Instant Tatkal / CNF booking open!`;
    if (isLiveCloudActive && targetAlert.id) {
      updateSeatAlertStatusInCloud(targetAlert.id, {
        isActive: true,
        triggered: true,
        triggerMessage: msg,
      }).catch(() => {});
    }
    triggerToast('⚡ DYNAMIC SEAT ALERT FIRED!', msg, 'ALERT');
  };

  const handleRemoveOfflineTicket = (ticketId: string) => {
    setOfflineTickets(prev => prev.filter(t => t.id !== ticketId));
    if (isLiveCloudActive) {
      deleteTicketFromCloud(ticketId).catch(() => {});
    }
    triggerToast('Removed', 'Ticket removed from wallet.', 'INFO');
  };

  const handleTopUpWallet = async (amountInr: number) => {
    if (isLiveCloudActive) {
      try {
        const nextBal = await topUpWalletInCloud(amountInr);
        if (nextBal !== null) {
          setCurrentUser((prev) => (prev ? { ...prev, walletBalance: nextBal } : prev));
          triggerToast('e-Wallet Topped Up (Live)', `Added ₹${amountInr} to your cloud-synced e-Wallet.`, 'SUCCESS');
          return;
        }
      } catch (err) {
        console.warn('Wallet top-up cloud error:', err);
      }
    }
    setCurrentUser((prev) =>
      prev ? { ...prev, walletBalance: prev.walletBalance + amountInr } : prev
    );
    triggerToast('e-Wallet Topped Up', `Added ₹${amountInr} in local mode.`, 'SUCCESS');
  };

  const handleImportLocalToCloud = async () => {
    if (!firebaseUser) return;
    setIsImportingCloud(true);
    try {
      const count = await importLocalGuestDataToCloud({
        tickets: offlineTickets,
        alerts: activeAlerts,
        passengers: savedMasterPassengers,
        customStations: getCustomStations(),
      });
      localStorage.setItem(`irctc_cloud_imported_${firebaseUser.uid}`, '1');
      setShowImportBanner(false);
      triggerToast(
        'Local Data Synced to Cloud',
        count > 0
          ? `Synced ${count} saved record(s) to your real-time Firestore account.`
          : 'Your account is already up to date.',
        'SUCCESS'
      );
    } catch {
      triggerToast('Sync Warning', 'Some local records could not be imported right now.', 'ALERT');
    } finally {
      setIsImportingCloud(false);
    }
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
        !authReady ? (
          <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center p-6 text-slate-600">
            <div className="w-10 h-10 rounded-full border-4 border-[#005288]/20 border-t-[#005288] animate-spin mb-3" />
            <div className="text-sm font-semibold text-slate-800">Checking your RailConnect session...</div>
          </div>
        ) : (
          <LoginScreen
            onLoginSuccess={(user) => {
              setCurrentUser(user);
              setShowLoginModal(false);
              if (user.authProvider === 'GOOGLE') {
                triggerToast(
                  'Signed in with Google',
                  `Welcome, ${user.fullName}. Real-time Cloud Firestore sync is now active.`,
                  'SUCCESS'
                );
              } else {
                triggerToast(
                  'Signed in to Demo Profile',
                  `Logged in as ${user.fullName}. Sign in with Google anytime for cloud sync.`,
                  'INFO'
                );
              }
            }}
            onContinueAsGuest={() => {
              setCurrentUser({
                username: 'guest_rail_user',
                fullName: 'Guest Passenger',
                email: 'guest@local',
                mobile: '',
                walletBalance: 2500.0,
                savedPassengers: [],
                seatAlerts: [],
                isLoggedIn: true,
                mPinSet: false,
                aadhaarVerified: false,
                authProvider: 'GUEST',
                photoURL: null,
              });
              setShowLoginModal(false);
            }}
          />
        )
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
        onLogout={async () => {
          await signOutFirebaseUser();
          setFirebaseUser(null);
          setCurrentUser(null);
          setShowImportBanner(false);
          setShowLoginModal(true);
          triggerToast('Signed Out', 'You have been signed out of RailConnect.', 'INFO');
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
        cloudSyncMode={cloudSyncMode}
        firebaseEmail={isVerifiedCloudUser(firebaseUser) ? firebaseUser.email : null}
        isAuthLoading={isGoogleAuthLoading}
        onSignInCloud={async () => {
          if (isGoogleAuthLoading) return;
          setIsGoogleAuthLoading(true);
          try {
            const res = await signInWithGoogleDetailed();
            if (res.user) {
              setShowLoginModal(false);
              triggerToast(
                'Signed in with Google',
                `Connected to Cloud Firestore as ${res.user.email || res.user.displayName}.`,
                'SUCCESS'
              );
            } else if (res.errorMessage) {
              triggerToast(
                res.cancelled ? 'Sign-In Cancelled' : 'Google Sign-In Failed',
                res.errorMessage,
                res.cancelled ? 'INFO' : 'ALERT'
              );
            }
          } finally {
            setIsGoogleAuthLoading(false);
          }
        }}
        onSwitchGoogleAccount={async () => {
          if (isGoogleAuthLoading) return;
          setIsGoogleAuthLoading(true);
          try {
            const res = await signInWithGoogleDetailed();
            if (res.user) {
              triggerToast(
                'Google Account Switched',
                `Now synced as ${res.user.email || res.user.displayName}.`,
                'SUCCESS'
              );
            } else if (res.errorMessage) {
              triggerToast(
                res.cancelled ? 'Switch Cancelled' : 'Account Switch Failed',
                res.errorMessage,
                res.cancelled ? 'INFO' : 'ALERT'
              );
            }
          } finally {
            setIsGoogleAuthLoading(false);
          }
        }}
        onSignOutCloud={async () => {
          await signOutFirebaseUser();
          setFirebaseUser(null);
          setShowImportBanner(false);
          setCurrentUser({
            username: 'guest_rail_user',
            fullName: 'Guest Passenger',
            email: 'guest@local',
            mobile: '',
            walletBalance: 2500.0,
            savedPassengers: [],
            seatAlerts: [],
            isLoggedIn: true,
            mPinSet: false,
            aadhaarVerified: false,
            authProvider: 'GUEST',
            photoURL: null,
          });
          triggerToast('Switched to Guest Local Mode', 'Cloud sync disconnected. Local browser data is preserved.', 'INFO');
        }}
      />

      {/* One-time Guest-to-Cloud Import Banner */}
      {showImportBanner && isLiveCloudActive && (() => {
        const customStationsCount = getCustomStations().length;
        const summaryParts: string[] = [];
        if (offlineTickets.length > 0) summaryParts.push(`${offlineTickets.length} ticket${offlineTickets.length === 1 ? '' : 's'}`);
        if (activeAlerts.length > 0) summaryParts.push(`${activeAlerts.length} alert${activeAlerts.length === 1 ? '' : 's'}`);
        if (savedMasterPassengers.length > 0) summaryParts.push(`${savedMasterPassengers.length} passenger${savedMasterPassengers.length === 1 ? '' : 's'}`);
        if (customStationsCount > 0) summaryParts.push(`${customStationsCount} custom station${customStationsCount === 1 ? '' : 's'}`);
        const summaryLabel = summaryParts.length > 0 ? summaryParts.join(', ') : 'saved records';

        return (
          <div className="max-w-7xl w-full mx-auto px-4 md:px-8 pt-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5 text-[#005288]">
                <CloudUpload className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900">
                    Guest records found ({summaryLabel})
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Import them into <strong>{firebaseUser?.email}</strong>, or keep them separate. All new bookings automatically sync in real time.
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  id="btn-keep-guest-separate"
                  type="button"
                  onClick={() => {
                    if (firebaseUser) localStorage.setItem(`irctc_cloud_imported_${firebaseUser.uid}`, '1');
                    setShowImportBanner(false);
                    triggerToast('Keeping Guest Data Separate', 'Only new bookings and changes will sync to your Google account.', 'INFO');
                  }}
                  className="px-3 py-1.5 text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-lg font-semibold transition whitespace-nowrap"
                >
                  Keep Separate
                </button>
                <button
                  id="btn-import-local-to-cloud"
                  type="button"
                  disabled={isImportingCloud}
                  onClick={handleImportLocalToCloud}
                  className="px-3.5 py-1.5 bg-[#005288] hover:bg-[#003d66] text-white font-bold rounded-lg transition disabled:opacity-60 whitespace-nowrap"
                >
                  {isImportingCloud ? 'Syncing...' : 'Sync Now'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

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
                boardingCode={bookingBoardingCode}
                destinationCode={bookingDestinationCode}
                onBoardingChange={setBookingBoardingCode}
                onDestinationChange={setBookingDestinationCode}
                onChangeRoute={handleJumpToRouteEditor}
              />
            ) : (
              /* Normal Search & Train Results */
              <>
                <TicketSearch
                  fromStation={fromStation}
                  toStation={toStation}
                  onFromStationChange={handleFromStationChange}
                  onToStationChange={handleToStationChange}
                  onSwapStations={handleSwapStations}
                  onSelectRoute={(f, t) => {
                    setFromStation(f);
                    setToStation(t);
                  }}
                  journeyDate={journeyDate}
                  onJourneyDateChange={setJourneyDate}
                  selectedQuota={selectedQuota}
                  onQuotaChange={setSelectedQuota}
                  selectedClass={selectedClassFilter}
                  onClassChange={setSelectedClassFilter}
                  availableOnly={availableOnly}
                  onToggleAvailableOnly={() => setAvailableOnly(!availableOnly)}
                  onSearchTrains={handleSearchTrains}
                  availableTrains={searchedTrains}
                  onApplyAiPlanAndOpenSeatMap={handleApplyAiPlanAndOpenSeatMap}
                  onTrackLiveTrain={(trNo) => {
                    setLiveTrackTrainNo(trNo);
                    setActiveTab('LIVE_TRACK');
                  }}
                />

                {/* Embedded Personalised Travel Recommendations */}
                <PersonalisedRecommendationsBar
                  fromStation={fromStation}
                  toStation={toStation}
                  availableTrains={searchedTrains}
                  savedPassengersCount={savedMasterPassengers.length}
                  pastTripsCount={offlineTickets.length}
                  firebaseUser={firebaseUser}
                  onOpenSeatMapForRecommendation={handleOpenSeatMapForRecommendation}
                  onOpenItineraryForTrain={(train) => {
                    setItineraryFocusedTrain(train);
                    const el = document.getElementById('section-ai-itinerary-generator');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  onPreferencesUpdated={(_prefs, syncedToCloud) => {
                    triggerToast(
                      syncedToCloud ? 'Preferences Synced to Firebase' : 'Travel Profile Updated',
                      'AI train and berth recommendations refreshed for your profile.',
                      'SUCCESS'
                    );
                  }}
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
                  fromStation={fromStation}
                  toStation={toStation}
                  onFromStationChange={handleFromStationChange}
                  onToStationChange={handleToStationChange}
                  onSwapStations={handleSwapStations}
                />

                {/* Embedded AI-Based Travel Itinerary Generator */}
                <AiTravelItineraryGenerator
                  fromStation={fromStation}
                  toStation={toStation}
                  availableTrains={searchedTrains}
                  focusedTrain={itineraryFocusedTrain || selectedTrainForBooking}
                  firebaseUser={firebaseUser}
                  onOpenSeatMapForTrain={handleOpenSeatMap}
                  onNotifyToast={triggerToast}
                />

                {/* Embedded Railway Travel FAQ Assistant */}
                <RailwayFaqAssistant
                  routeContext={`${fromStation.code}-${toStation.code}`}
                  onOpenFullRailSaathi={() => setActiveTab('RAIL_SAATHI')}
                />
              </>
            )}
          </div>
        )}

        {/* TAB 2: LIVE TRAIN STATUS (WHERE IS MY TRAIN) */}
        {activeTab === 'LIVE_TRACK' && (
          <LiveTrainTracker
            initialTrainNumber={selectedTrainForBooking?.trainNumber || liveTrackTrainNo || '22436'}
            isOfflineMode={isOfflineMode}
            customPoolTrains={searchedTrains}
            firebaseUser={firebaseUser}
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
            cloudSyncActive={isLiveCloudActive}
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
            cloudSyncActive={isLiveCloudActive}
            walletBalance={currentUser?.walletBalance}
            onTopUpWallet={handleTopUpWallet}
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
            firebaseUser={firebaseUser}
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
          train={selectedTrainForBooking}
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
          journeyDate={journeyDate}
          firebaseUser={firebaseUser}
          isOfflineMode={isOfflineMode}
          boardingCode={bookingBoardingCode}
          destinationCode={bookingDestinationCode}
          onBoardingChange={setBookingBoardingCode}
          onDestinationChange={setBookingDestinationCode}
          onChangeRoute={handleJumpToRouteEditor}
          onLiveConflict={(seatLabel) =>
            triggerToast(
              'Seat Just Reserved',
              `Seat ${seatLabel} was booked by another passenger in real time. Please choose another available berth.`,
              'ALERT'
            )
          }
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
