export type CoachClass = '1A' | '2A' | '3A' | '3E' | 'CC' | 'EC' | 'SL' | '2S' | 'EV';

export type QuotaType = 'GN' | 'TQ' | 'PT' | 'LD' | 'SS' | 'HP';

export type BerthPreference =
  | 'LB' // Lower Berth
  | 'MB' // Middle Berth
  | 'UB' // Upper Berth
  | 'SL' // Side Lower
  | 'SU' // Side Upper
  | 'SM' // Side Middle (3E)
  | 'WS' // Window Seat
  | 'AS' // Aisle Seat
  | 'MS' // Middle Seat
  | 'CP' // Coupe (1A)
  | 'CB' // Cabin (1A)
  | 'NONE';

export type SeatStatus = 'AVAILABLE' | 'OCCUPIED' | 'SELECTED' | 'LADIES' | 'SENIOR' | 'DISABLED';

export interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
  platforms?: number;
}

export interface StationHalt {
  stationCode: string;
  stationName: string;
  arrivalTime: string;
  departureTime: string;
  haltMinutes: number;
  distanceKm: number;
  dayNumber: number;
  platform: string;
  actualArrival?: string;
  actualDeparture?: string;
  status: 'PASSED' | 'CURRENT' | 'UPCOMING';
  delayMinutes: number;
}

export interface ClassFareAvailability {
  coachClass: CoachClass;
  className: string;
  baseFare: number;
  dynamicSurge: number;
  currentFare: number;
  status: 'AVAILABLE' | 'RAC' | 'WL' | 'REGRET';
  seatsCount: number;
  totalSeatsInClass?: number;
  confirmationProbability?: number; // 0 - 100%
  tatkalSeatsCount?: number;
  tatkalFare?: number;
  lastUpdated: string;
}

export interface Train {
  trainNumber: string;
  trainName: string;
  type: 'VANDE_BHARAT' | 'RAJDHANI' | 'SHATABDI' | 'TEJAS' | 'DURONTO' | 'SUPERFAST' | 'MAIL_EXPRESS' | 'GARIB_RATH' | 'JAN_SHATABDI' | 'HUMSAFAR';
  fromStation: Station;
  toStation: Station;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  runningDays: string[]; // ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
  classes: ClassFareAvailability[];
  halts: StationHalt[];
  pantryAvailable: boolean;
  onTimeRating: number; // 1 to 5
  coachComposition: string[]; // e.g. ['ENG', 'GEN', 'S1', 'S2', 'B1', 'B2', 'A1', 'H1', 'GRD']
  distanceKm: number;
  speedKmh: number;
}

export interface SeatInfo {
  id: string; // e.g. "B1-23"
  seatNumber: number;
  coachName: string; // e.g. "B1"
  coachClass: CoachClass;
  berthType: BerthPreference;
  cabinOrBayNumber?: number;
  status: SeatStatus;
  genderReserved?: 'MALE' | 'FEMALE' | 'ANY' | 'SENIOR';
  isTatkalQuota?: boolean;
}

export interface Passenger {
  id: string;
  fullName: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'TRANSGENDER';
  berthPreference: BerthPreference;
  foodPreference: 'VEG' | 'NON_VEG' | 'NO_FOOD';
  isSeniorCitizen?: boolean;
  allocatedCoach?: string;
  allocatedSeat?: number;
  allocatedBerth?: BerthPreference;
  bookingStatus: string; // e.g. "CNF", "WL 14", "RAC 4"
  currentStatus: string; // e.g. "CNF", "RAC 2"
}

export interface SavedMasterPassenger {
  id: string;
  fullName: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'TRANSGENDER';
  berthPreference: BerthPreference;
  foodPreference: 'VEG' | 'NON_VEG' | 'NO_FOOD';
  idCardType?: string;
  idCardNumber?: string;
}

export interface PaymentDetails {
  method: 'IPAY_UPI' | 'E_WALLET' | 'CREDIT_DEBIT_CARD' | 'NET_BANKING' | 'PAY_LATER';
  transactionId: string;
  paymentTime: string;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  amount: number;
  convenienceFee: number;
  travelInsuranceFee: number;
  gstAmount: number;
  totalPaid: number;
}

export interface BookedTicket {
  id?: string;
  pnrNumber: string;
  transactionId: string;
  trainNumber: string;
  trainName: string;
  fromStation: Station;
  toStation: Station;
  journeyDate: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  coachClass: CoachClass;
  quota: QuotaType;
  passengers: Passenger[];
  payment: PaymentDetails;
  boardingStation?: Station;
  platformNumber: string;
  chartStatus: 'CHART_PREPARED' | 'CHART_NOT_PREPARED';
  bookingDate?: string;
  bookingTimestamp?: number;
  qrCodeData?: string;
  coachPosition: string;
  isTatkal: boolean;
  isSavedOffline: boolean;
}

export interface SeatAlert {
  id: string;
  trainNumber: string;
  trainName: string;
  fromStationCode: string;
  toStationCode: string;
  journeyDate: string;
  coachClass: CoachClass;
  quota?: QuotaType;
  thresholdSeats?: number;
  targetStatus?: 'AVAILABLE' | 'RAC_LESS_THAN_10' | 'WL_LESS_THAN_20';
  targetMaxFare?: number;
  createdAt: string;
  isActive?: boolean;
  triggered?: boolean;
  triggerMessage?: string;
}

export interface UserProfile {
  username: string;
  fullName: string;
  email: string;
  mobile: string;
  isLoggedIn?: boolean;
  mPinSet?: boolean;
  walletBalance: number;
  aadhaarVerified: boolean;
  savedMasterPassengersCount?: number;
  savedPassengers?: SavedMasterPassenger[];
  seatAlerts?: SeatAlert[];
  photoURL?: string | null;
  authProvider?: 'GOOGLE' | 'DEMO' | 'GUEST';
  firebaseUid?: string;
}

export interface LiveHaltStatus {
  stationCode: string;
  stationName: string;
  scheduledArrival: string;
  actualArrival: string;
  scheduledDeparture: string;
  actualDeparture: string;
  delayMinutes: number;
  status: 'DEPARTED' | 'CURRENT' | 'UPCOMING';
  platform: string;
}

export interface LiveTrainStatus {
  trainNumber: string;
  trainName: string;
  currentStation: string;
  currentStationCode: string;
  nextStation: string;
  nextStationCode: string;
  delayMinutes: number;
  statusMessage: string;
  currentSpeedKmH: number;
  lastUpdatedTime: string;
  distanceCoveredKm: number;
  totalDistanceKm: number;
  platformNumber: string;
  haltStationStatuses: LiveHaltStatus[];
}

export interface PnrPassengerStatus {
  passengerIndex?: number;
  passengerNumber?: number;
  name?: string;
  bookingStatus: string;
  currentStatus: string;
  coach: string;
  berth: string;
  berthType: string;
  confirmationProbability?: number;
}

export interface PnrStatusResponse {
  pnrNumber: string;
  trainNumber: string;
  trainName: string;
  dateOfJourney?: string;
  journeyDate?: string;
  fromStation: string | Station;
  toStation: string | Station;
  boardingStation?: string;
  reservationClass?: CoachClass;
  coachClass?: CoachClass;
  quota: QuotaType;
  chartStatus: 'CHART_PREPARED' | 'CHART_NOT_PREPARED';
  passengers: PnrPassengerStatus[];
  platformNumber: string;
  coachPosition: string;
  bookingDate?: string;
}

export type TravelOptimizationStyle = 'FASTEST' | 'BUDGET' | 'COMFORT_SENIOR' | 'TATKAL_PRO' | 'SCENIC';

export type ItineraryTheme = 'HERITAGE' | 'PILGRIMAGE' | 'FAMILY' | 'BUDGET' | 'LUXURY' | 'BUSINESS';

export interface UserTravelPreferences {
  preferredClass: CoachClass;
  preferredBerth: BerthPreference;
  travelStyle: TravelOptimizationStyle;
  dietaryPreference: 'VEG' | 'NON_VEG' | 'JAIN' | 'NO_FOOD';
  favoriteRoute: string;
}

export interface AiJourneyPlanOption {
  trainNumber: string;
  trainName: string;
  fromStationCode: string;
  toStationCode: string;
  recommendedClass: CoachClass;
  recommendedQuota: QuotaType;
  recommendedBerth: BerthPreference;
  estimatedFareInr: number;
  confirmationChancePercent: number;
  travelTimeSummary: string;
  aiReasoning: string;
  proBookingTip: string;
}

export interface AiJourneyPlanResponse {
  detectedOriginCode: string;
  detectedDestinationCode: string;
  recommendedQuota: QuotaType;
  strategyHeadline: string;
  topRecommendation: AiJourneyPlanOption;
  alternativeOptions: AiJourneyPlanOption[];
  source: string;
}

export interface AiTrainRecommendation {
  trainNumber: string;
  trainName: string;
  recommendedClass: CoachClass;
  recommendedBerth: BerthPreference;
  estimatedFare: number;
  matchScorePercent: number;
  headlineReason: string;
  personalizationFactors: string[];
  berthComfortNote: string;
}

export interface AiItineraryDayPlan {
  dayNumber: number;
  dayTitle: string;
  morningPlan: string;
  afternoonPlan: string;
  eveningPlan: string;
  railwayTransitTip: string;
  localFoodHighlight: string;
}

export interface AiTravelItinerary {
  id: string;
  title: string;
  fromStationCode: string;
  toStationCode: string;
  trainNumber: string;
  trainName: string;
  daysCount: number;
  travelTheme: ItineraryTheme;
  itineraryMarkdown: string;
  days: AiItineraryDayPlan[];
  packingAndStationTips: string[];
  estimatedLocalBudgetInr: number;
  createdAt: string;
  syncedToFirebase?: boolean;
}

export interface AiFaqItem {
  id: string;
  category: 'TATKAL' | 'PNR_WAITLIST' | 'REFUND_TDR' | 'LUGGAGE_RULES' | 'CATERING_PANTRY' | 'SENIOR_LADIES';
  question: string;
  shortAnswer: string;
  officialRuleReference: string;
  proTip: string;
}

