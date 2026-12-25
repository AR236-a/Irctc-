import { Station, Train, CoachClass, SeatInfo, BerthPreference, BookedTicket, SavedMasterPassenger, UserProfile, SeatAlert, LiveTrainStatus } from '../types';

export const POPULAR_STATIONS: Station[] = [
  { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
  { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', platforms: 10 },
  { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 18 },
  { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata', state: 'West Bengal', platforms: 23 },
  { code: 'SBC', name: 'KSR Bengaluru City Junction', city: 'Bengaluru', state: 'Karnataka', platforms: 10 },
  { code: 'MAS', name: 'MGR Chennai Central', city: 'Chennai', state: 'Tamil Nadu', platforms: 12 },
  { code: 'PNBE', name: 'Patna Junction', city: 'Patna', state: 'Bihar', platforms: 10 },
  { code: 'ADI', name: 'Ahmedabad Junction', city: 'Ahmedabad', state: 'Gujarat', platforms: 12 },
  { code: 'BSB', name: 'Varanasi Junction', city: 'Varanasi', state: 'Uttar Pradesh', platforms: 9 },
  { code: 'LKO', name: 'Lucknow Charbagh NR', city: 'Lucknow', state: 'Uttar Pradesh', platforms: 9 },
  { code: 'HYB', name: 'Hyderabad Deccan Nampally', city: 'Hyderabad', state: 'Telangana', platforms: 6 },
  { code: 'SC', name: 'Secunderabad Junction', city: 'Hyderabad', state: 'Telangana', platforms: 10 },
  { code: 'JP', name: 'Jaipur Junction', city: 'Jaipur', state: 'Rajasthan', platforms: 8 },
  { code: 'PUNE', name: 'Pune Junction', city: 'Pune', state: 'Maharashtra', platforms: 6 },
  { code: 'GKP', name: 'Gorakhpur Junction', city: 'Gorakhpur', state: 'Uttar Pradesh', platforms: 10 },
  { code: 'CNB', name: 'Kanpur Central', city: 'Kanpur', state: 'Uttar Pradesh', platforms: 10 },
  { code: 'BPL', name: 'Bhopal Junction', city: 'Bhopal', state: 'Madhya Pradesh', platforms: 6 },
  { code: 'MAO', name: 'Madgaon Junction', city: 'Goa', state: 'Goa', platforms: 4 },
  { code: 'TVC', name: 'Thiruvananthapuram Central', city: 'Thiruvananthapuram', state: 'Kerala', platforms: 5 },
  { code: 'GHY', name: 'Guwahati', city: 'Guwahati', state: 'Assam', platforms: 7 },
  { code: 'ASR', name: 'Amritsar Junction', city: 'Amritsar', state: 'Punjab', platforms: 7 },
  { code: 'AGC', name: 'Agra Cantt', city: 'Agra', state: 'Uttar Pradesh', platforms: 6 }
];

export const INITIAL_TRAINS: Train[] = [
  {
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'BSB', name: 'Varanasi Junction', city: 'Varanasi', state: 'Uttar Pradesh', platforms: 9 },
    departureTime: '06:00',
    arrivalTime: '14:00',
    duration: '8h 00m',
    runningDays: ['TUE', 'WED', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 759,
    speedKmh: 130,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'ENG'],
    classes: [
      {
        coachClass: 'CC',
        className: 'AC Chair Car',
        baseFare: 1750,
        dynamicSurge: 180,
        currentFare: 1930,
        status: 'AVAILABLE',
        seatsCount: 48,
        confirmationProbability: 100,
        tatkalSeatsCount: 16,
        tatkalFare: 2280,
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'EC',
        className: 'Exec. Chair Car',
        baseFare: 3300,
        dynamicSurge: 300,
        currentFare: 3600,
        status: 'AVAILABLE',
        seatsCount: 14,
        confirmationProbability: 100,
        tatkalSeatsCount: 6,
        tatkalFare: 4150,
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '06:00', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '16', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrivalTime: '10:08', departureTime: '10:10', haltMinutes: 2, distanceKm: 440, dayNumber: 1, platform: '5', status: 'CURRENT', delayMinutes: 2, actualArrival: '10:10', actualDeparture: '10:12' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Junction', arrivalTime: '12:08', departureTime: '12:10', haltMinutes: 2, distanceKm: 635, dayNumber: 1, platform: '6', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BSB', stationName: 'Varanasi Junction', arrivalTime: '14:00', departureTime: '--', haltMinutes: 0, distanceKm: 759, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  {
    trainNumber: '12952',
    trainName: 'Mumbai Tejas Rajdhani Express',
    type: 'RAJDHANI',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', platforms: 10 },
    departureTime: '16:55',
    arrivalTime: '08:35',
    duration: '15h 40m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 1386,
    speedKmh: 120,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'PC', 'GRD'],
    classes: [
      {
        coachClass: '1A',
        className: '1st Class AC',
        baseFare: 4920,
        dynamicSurge: 520,
        currentFare: 5440,
        status: 'AVAILABLE',
        seatsCount: 4,
        confirmationProbability: 100,
        tatkalSeatsCount: 2,
        tatkalFare: 6100,
        lastUpdated: '1 min ago'
      },
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: 3020,
        dynamicSurge: 410,
        currentFare: 3430,
        status: 'AVAILABLE',
        seatsCount: 22,
        confirmationProbability: 100,
        tatkalSeatsCount: 8,
        tatkalFare: 3950,
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: 2190,
        dynamicSurge: 380,
        currentFare: 2570,
        status: 'AVAILABLE',
        seatsCount: 65,
        confirmationProbability: 100,
        tatkalSeatsCount: 24,
        tatkalFare: 2980,
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3E',
        className: '3 AC Economy',
        baseFare: 1980,
        dynamicSurge: 220,
        currentFare: 2200,
        status: 'AVAILABLE',
        seatsCount: 38,
        confirmationProbability: 100,
        tatkalSeatsCount: 14,
        tatkalFare: 2520,
        lastUpdated: '2 min ago'
      }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '16:55', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'KOTA', stationName: 'Kota Junction', arrivalTime: '21:30', departureTime: '21:40', haltMinutes: 10, distanceKm: 466, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 5 },
      { stationCode: 'RTM', stationName: 'Ratlam Junction', arrivalTime: '00:55', departureTime: '00:58', haltMinutes: 3, distanceKm: 732, dayNumber: 2, platform: '4', status: 'CURRENT', delayMinutes: 8, actualArrival: '01:03' },
      { stationCode: 'BRC', stationName: 'Vadodara Junction', arrivalTime: '03:48', departureTime: '03:56', haltMinutes: 8, distanceKm: 993, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'ST', stationName: 'Surat', arrivalTime: '05:13', departureTime: '05:18', haltMinutes: 5, distanceKm: 1123, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BVI', stationName: 'Borivali', arrivalTime: '07:58', departureTime: '08:00', haltMinutes: 2, distanceKm: 1356, dayNumber: 2, platform: '7', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrivalTime: '08:35', departureTime: '--', haltMinutes: 0, distanceKm: 1386, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  {
    trainNumber: '12302',
    trainName: 'Howrah Rajdhani Express (via Gaya)',
    type: 'RAJDHANI',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata', state: 'West Bengal', platforms: 23 },
    departureTime: '16:50',
    arrivalTime: '09:55',
    duration: '17h 05m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.7,
    distanceKm: 1451,
    speedKmh: 115,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'PC', 'GRD'],
    classes: [
      {
        coachClass: '1A',
        className: '1st Class AC',
        baseFare: 4850,
        dynamicSurge: 490,
        currentFare: 5340,
        status: 'AVAILABLE',
        seatsCount: 6,
        confirmationProbability: 100,
        tatkalSeatsCount: 2,
        tatkalFare: 5980,
        lastUpdated: 'Just now'
      },
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: 2980,
        dynamicSurge: 380,
        currentFare: 3360,
        status: 'RAC',
        seatsCount: 8,
        confirmationProbability: 92,
        tatkalSeatsCount: 6,
        tatkalFare: 3850,
        lastUpdated: '1 min ago'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: 2120,
        dynamicSurge: 290,
        currentFare: 2410,
        status: 'AVAILABLE',
        seatsCount: 34,
        confirmationProbability: 100,
        tatkalSeatsCount: 18,
        tatkalFare: 2840,
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '16:50', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '4', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrivalTime: '21:32', departureTime: '21:37', haltMinutes: 5, distanceKm: 440, dayNumber: 1, platform: '5', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Junction', arrivalTime: '23:43', departureTime: '23:45', haltMinutes: 2, distanceKm: 635, dayNumber: 1, platform: '4', status: 'CURRENT', delayMinutes: 10 },
      { stationCode: 'DDU', stationName: 'Pt DD Upadhyaya Jn', arrivalTime: '01:42', departureTime: '01:52', haltMinutes: 10, distanceKm: 787, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'GAYA', stationName: 'Gaya Junction', arrivalTime: '03:55', departureTime: '03:58', haltMinutes: 3, distanceKm: 992, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'DHN', stationName: 'Dhanbad Junction', arrivalTime: '06:33', departureTime: '06:38', haltMinutes: 5, distanceKm: 1192, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'ASN', stationName: 'Asansol Junction', arrivalTime: '07:28', departureTime: '07:30', haltMinutes: 2, distanceKm: 1251, dayNumber: 2, platform: '5', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'HWH', stationName: 'Howrah Junction', arrivalTime: '09:55', departureTime: '--', haltMinutes: 0, distanceKm: 1451, dayNumber: 2, platform: '9', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  {
    trainNumber: '12004',
    trainName: 'Lucknow Swarna Shatabdi Express',
    type: 'SHATABDI',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'LKO', name: 'Lucknow Charbagh NR', city: 'Lucknow', state: 'Uttar Pradesh', platforms: 9 },
    departureTime: '06:10',
    arrivalTime: '12:40',
    duration: '6h 30m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.6,
    distanceKm: 512,
    speedKmh: 110,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'E1', 'E2', 'C9', 'C10', 'ENG'],
    classes: [
      {
        coachClass: 'CC',
        className: 'AC Chair Car',
        baseFare: 1165,
        dynamicSurge: 120,
        currentFare: 1285,
        status: 'AVAILABLE',
        seatsCount: 92,
        confirmationProbability: 100,
        tatkalSeatsCount: 28,
        tatkalFare: 1540,
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'EC',
        className: 'Exec. Chair Car',
        baseFare: 2125,
        dynamicSurge: 180,
        currentFare: 2305,
        status: 'AVAILABLE',
        seatsCount: 18,
        confirmationProbability: 100,
        tatkalSeatsCount: 8,
        tatkalFare: 2650,
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '06:10', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '6', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'GZB', stationName: 'Ghaziabad', arrivalTime: '06:48', departureTime: '06:50', haltMinutes: 2, distanceKm: 25, dayNumber: 1, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'ALJN', stationName: 'Aligarh Junction', arrivalTime: '07:47', departureTime: '07:49', haltMinutes: 2, distanceKm: 131, dayNumber: 1, platform: '3', status: 'PASSED', delayMinutes: 2 },
      { stationCode: 'TDL', stationName: 'Tundla Junction', arrivalTime: '08:43', departureTime: '08:45', haltMinutes: 2, distanceKm: 209, dayNumber: 1, platform: '5', status: 'CURRENT', delayMinutes: 3 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrivalTime: '11:20', departureTime: '11:25', haltMinutes: 5, distanceKm: 440, dayNumber: 1, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'LKO', stationName: 'Lucknow Charbagh NR', arrivalTime: '12:40', departureTime: '--', haltMinutes: 0, distanceKm: 512, dayNumber: 1, platform: '2', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  {
    trainNumber: '12137',
    trainName: 'Punjab Mail',
    type: 'SUPERFAST',
    fromStation: { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 18 },
    toStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    departureTime: '19:35',
    arrivalTime: '19:10',
    duration: '23h 35m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.4,
    distanceKm: 1541,
    speedKmh: 85,
    coachComposition: ['ENG', 'GEN', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'PC', 'B1', 'B2', 'B3', 'B4', 'A1', 'A2', 'H1', 'GEN', 'GRD'],
    classes: [
      {
        coachClass: '1A',
        className: '1st Class AC',
        baseFare: 4230,
        dynamicSurge: 0,
        currentFare: 4230,
        status: 'AVAILABLE',
        seatsCount: 3,
        confirmationProbability: 100,
        tatkalSeatsCount: 2,
        tatkalFare: 4850,
        lastUpdated: '4 min ago'
      },
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: 2470,
        dynamicSurge: 180,
        currentFare: 2650,
        status: 'AVAILABLE',
        seatsCount: 16,
        confirmationProbability: 100,
        tatkalSeatsCount: 6,
        tatkalFare: 3080,
        lastUpdated: '1 min ago'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: 1720,
        dynamicSurge: 150,
        currentFare: 1870,
        status: 'WL',
        seatsCount: 12,
        confirmationProbability: 84,
        tatkalSeatsCount: 20,
        tatkalFare: 2210,
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'SL',
        className: 'Sleeper Class',
        baseFare: 645,
        dynamicSurge: 50,
        currentFare: 695,
        status: 'AVAILABLE',
        seatsCount: 114,
        confirmationProbability: 100,
        tatkalSeatsCount: 48,
        tatkalFare: 845,
        lastUpdated: 'Just now'
      },
      {
        coachClass: '2S',
        className: 'Second Sitting',
        baseFare: 385,
        dynamicSurge: 0,
        currentFare: 385,
        status: 'AVAILABLE',
        seatsCount: 42,
        confirmationProbability: 100,
        tatkalSeatsCount: 20,
        tatkalFare: 440,
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: 'CSMT', stationName: 'Mumbai CSMT', arrivalTime: '--', departureTime: '19:35', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '18', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'DR', stationName: 'Dadar Central', arrivalTime: '19:47', departureTime: '19:50', haltMinutes: 3, distanceKm: 9, dayNumber: 1, platform: '4', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'KYN', stationName: 'Kalyan Junction', arrivalTime: '20:32', departureTime: '20:35', haltMinutes: 3, distanceKm: 54, dayNumber: 1, platform: '4', status: 'PASSED', delayMinutes: 2 },
      { stationCode: 'NK', stationName: 'Nashik Road', arrivalTime: '23:10', departureTime: '23:15', haltMinutes: 5, distanceKm: 187, dayNumber: 1, platform: '2', status: 'CURRENT', delayMinutes: 14, actualArrival: '23:24' },
      { stationCode: 'BSL', stationName: 'Bhusaval Junction', arrivalTime: '02:45', departureTime: '02:50', haltMinutes: 5, distanceKm: 444, dayNumber: 2, platform: '3', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BPL', stationName: 'Bhopal Junction', arrivalTime: '09:30', departureTime: '09:35', haltMinutes: 5, distanceKm: 843, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'GWL', stationName: 'Gwalior Junction', arrivalTime: '14:02', departureTime: '14:04', haltMinutes: 2, distanceKm: 1231, dayNumber: 2, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrivalTime: '15:45', departureTime: '15:50', haltMinutes: 5, distanceKm: 1349, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '19:10', departureTime: '--', haltMinutes: 0, distanceKm: 1541, dayNumber: 2, platform: '5', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  {
    trainNumber: '12051',
    trainName: 'Jan Shatabdi Express (Vistadome Attached)',
    type: 'SHATABDI',
    fromStation: { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 18 },
    toStation: { code: 'MAO', name: 'Madgaon Junction', city: 'Goa', state: 'Goa', platforms: 4 },
    departureTime: '05:10',
    arrivalTime: '14:10',
    duration: '9h 00m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 571,
    speedKmh: 95,
    coachComposition: ['ENG', 'EV1', 'CC1', 'CC2', 'CC3', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'GRD'],
    classes: [
      {
        coachClass: 'EV',
        className: 'Vistadome Glass Coach',
        baseFare: 2495,
        dynamicSurge: 250,
        currentFare: 2745,
        status: 'AVAILABLE',
        seatsCount: 16,
        confirmationProbability: 100,
        tatkalSeatsCount: 6,
        tatkalFare: 3100,
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'CC',
        className: 'AC Chair Car',
        baseFare: 1020,
        dynamicSurge: 90,
        currentFare: 1110,
        status: 'AVAILABLE',
        seatsCount: 54,
        confirmationProbability: 100,
        tatkalSeatsCount: 18,
        tatkalFare: 1350,
        lastUpdated: '1 min ago'
      },
      {
        coachClass: '2S',
        className: 'Second Sitting',
        baseFare: 295,
        dynamicSurge: 0,
        currentFare: 295,
        status: 'AVAILABLE',
        seatsCount: 88,
        confirmationProbability: 100,
        tatkalSeatsCount: 30,
        tatkalFare: 340,
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: 'CSMT', stationName: 'Mumbai CSMT', arrivalTime: '--', departureTime: '05:10', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '7', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'DR', stationName: 'Dadar Central', arrivalTime: '05:20', departureTime: '05:22', haltMinutes: 2, distanceKm: 9, dayNumber: 1, platform: '5', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'TNA', stationName: 'Thane', arrivalTime: '05:43', departureTime: '05:45', haltMinutes: 2, distanceKm: 34, dayNumber: 1, platform: '7', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'PNVL', stationName: 'Panvel', arrivalTime: '06:23', departureTime: '06:25', haltMinutes: 2, distanceKm: 68, dayNumber: 1, platform: '7', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'RN', stationName: 'Ratnagiri', arrivalTime: '10:40', departureTime: '10:45', haltMinutes: 5, distanceKm: 348, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 5 },
      { stationCode: 'THVM', stationName: 'Thivim', arrivalTime: '13:20', departureTime: '13:22', haltMinutes: 2, distanceKm: 529, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'MAO', stationName: 'Madgaon Junction', arrivalTime: '14:10', departureTime: '--', haltMinutes: 0, distanceKm: 571, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  {
    trainNumber: '12626',
    trainName: 'Kerala Superfast Express',
    type: 'SUPERFAST',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'SBC', name: 'KSR Bengaluru City Junction', city: 'Bengaluru', state: 'Karnataka', platforms: 10 },
    departureTime: '20:10',
    arrivalTime: '06:30',
    duration: '34h 20m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.5,
    distanceKm: 2390,
    speedKmh: 80,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'PC', 'B1', 'B2', 'B3', 'B4', 'B5', 'A1', 'A2', 'H1', 'GEN', 'GRD'],
    classes: [
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: 3290,
        dynamicSurge: 240,
        currentFare: 3530,
        status: 'AVAILABLE',
        seatsCount: 12,
        confirmationProbability: 100,
        tatkalSeatsCount: 4,
        tatkalFare: 4050,
        lastUpdated: '3 min ago'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: 2280,
        dynamicSurge: 190,
        currentFare: 2470,
        status: 'AVAILABLE',
        seatsCount: 42,
        confirmationProbability: 100,
        tatkalSeatsCount: 16,
        tatkalFare: 2890,
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'SL',
        className: 'Sleeper Class',
        baseFare: 875,
        dynamicSurge: 60,
        currentFare: 935,
        status: 'RAC',
        seatsCount: 14,
        confirmationProbability: 88,
        tatkalSeatsCount: 36,
        tatkalFare: 1120,
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '20:10', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '3', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrivalTime: '22:20', departureTime: '22:25', haltMinutes: 5, distanceKm: 195, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'GWL', stationName: 'Gwalior Junction', arrivalTime: '23:56', departureTime: '23:58', haltMinutes: 2, distanceKm: 313, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 6 },
      { stationCode: 'BPL', stationName: 'Bhopal Junction', arrivalTime: '05:30', departureTime: '05:35', haltMinutes: 5, distanceKm: 705, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NGP', stationName: 'Nagpur Junction', arrivalTime: '11:45', departureTime: '11:50', haltMinutes: 5, distanceKm: 1095, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BPQ', stationName: 'Balharshah', arrivalTime: '15:15', departureTime: '15:20', haltMinutes: 5, distanceKm: 1304, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', arrivalTime: '06:30', departureTime: '--', haltMinutes: 0, distanceKm: 2390, dayNumber: 3, platform: '4', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 8. NDLS - SVDK Katra Vande Bharat Express (Northern Railway - J&K Pilgrimage)
  {
    trainNumber: '22439',
    trainName: 'New Delhi - SMVD Katra Vande Bharat Express',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'SVDK', name: 'Shri Mata Vaishno Devi Katra', city: 'Katra / Jammu', state: 'Jammu and Kashmir', platforms: 4 },
    departureTime: '06:00',
    arrivalTime: '14:00',
    duration: '8h 00m',
    runningDays: ['MON', 'TUE', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 655,
    speedKmh: 118,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'C13', 'C14', 'ENG'],
    classes: [
      { coachClass: 'CC', className: 'AC Chair Car', baseFare: 1450, dynamicSurge: 165, currentFare: 1615, status: 'AVAILABLE', seatsCount: 48, totalSeatsInClass: 78, confirmationProbability: 100, tatkalSeatsCount: 18, tatkalFare: 1980, lastUpdated: 'Just now' },
      { coachClass: 'EC', className: 'Exec. Chair Car', baseFare: 2750, dynamicSurge: 260, currentFare: 3010, status: 'AVAILABLE', seatsCount: 14, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 6, tatkalFare: 3450, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '06:00', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '16', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'UMB', stationName: 'Ambala Cantt Junction', arrivalTime: '08:00', departureTime: '08:02', haltMinutes: 2, distanceKm: 198, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'LDH', stationName: 'Ludhiana Junction', arrivalTime: '09:19', departureTime: '09:21', haltMinutes: 2, distanceKm: 312, dayNumber: 1, platform: '2', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'PTKC', stationName: 'Pathankot Cantt', arrivalTime: '11:23', departureTime: '11:25', haltMinutes: 2, distanceKm: 477, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'JAT', stationName: 'Jammu Tawi', arrivalTime: '12:38', departureTime: '12:40', haltMinutes: 2, distanceKm: 577, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'SVDK', stationName: 'Shri Mata Vaishno Devi Katra', arrivalTime: '14:00', departureTime: '--', haltMinutes: 0, distanceKm: 655, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 9. Mumbai Central - Gandhinagar Capital Vande Bharat Express (Western Railway)
  {
    trainNumber: '20901',
    trainName: 'Mumbai Central - Gandhinagar Capital Vande Bharat',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', platforms: 10 },
    toStation: { code: 'ADI', name: 'Ahmedabad Junction', city: 'Ahmedabad', state: 'Gujarat', platforms: 12 },
    departureTime: '06:00',
    arrivalTime: '11:25',
    duration: '5h 25m',
    runningDays: ['MON', 'TUE', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 492,
    speedKmh: 125,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'ENG'],
    classes: [
      { coachClass: 'CC', className: 'AC Chair Car', baseFare: 1210, dynamicSurge: 140, currentFare: 1350, status: 'AVAILABLE', seatsCount: 56, totalSeatsInClass: 78, confirmationProbability: 100, tatkalSeatsCount: 20, tatkalFare: 1680, lastUpdated: 'Just now' },
      { coachClass: 'EC', className: 'Exec. Chair Car', baseFare: 2295, dynamicSurge: 210, currentFare: 2505, status: 'AVAILABLE', seatsCount: 16, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 8, tatkalFare: 2890, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrivalTime: '--', departureTime: '06:00', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BVI', stationName: 'Borivali', arrivalTime: '06:23', departureTime: '06:25', haltMinutes: 2, distanceKm: 30, dayNumber: 1, platform: '6', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'VAPI', stationName: 'Vapi (Daman & Silvassa)', arrivalTime: '07:56', departureTime: '07:58', haltMinutes: 2, distanceKm: 170, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'ST', stationName: 'Surat', arrivalTime: '08:50', departureTime: '08:53', haltMinutes: 3, distanceKm: 263, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BRC', stationName: 'Vadodara Junction', arrivalTime: '10:10', departureTime: '10:13', haltMinutes: 3, distanceKm: 392, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'ADI', stationName: 'Ahmedabad Junction', arrivalTime: '11:25', departureTime: '--', haltMinutes: 0, distanceKm: 492, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 10. MGR Chennai Central - Mysuru Vande Bharat Express (Southern Railway)
  {
    trainNumber: '20607',
    trainName: 'MGR Chennai Central - Mysuru Vande Bharat Express',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'MAS', name: 'MGR Chennai Central', city: 'Chennai', state: 'Tamil Nadu', platforms: 17 },
    toStation: { code: 'MYS', name: 'Mysuru Junction', city: 'Mysuru', state: 'Karnataka', platforms: 6 },
    departureTime: '05:50',
    arrivalTime: '12:20',
    duration: '6h 30m',
    runningDays: ['MON', 'TUE', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 497,
    speedKmh: 112,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'ENG'],
    classes: [
      { coachClass: 'CC', className: 'AC Chair Car', baseFare: 1200, dynamicSurge: 150, currentFare: 1350, status: 'AVAILABLE', seatsCount: 42, totalSeatsInClass: 78, confirmationProbability: 100, tatkalSeatsCount: 16, tatkalFare: 1690, lastUpdated: 'Just now' },
      { coachClass: 'EC', className: 'Exec. Chair Car', baseFare: 2290, dynamicSurge: 205, currentFare: 2495, status: 'AVAILABLE', seatsCount: 11, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 6, tatkalFare: 2880, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'MAS', stationName: 'MGR Chennai Central', arrivalTime: '--', departureTime: '05:50', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '7', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'KPD', stationName: 'Katpadi Junction (Vellore)', arrivalTime: '07:23', departureTime: '07:25', haltMinutes: 2, distanceKm: 130, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'SBC', stationName: 'KSR Bengaluru City Junction', arrivalTime: '10:15', departureTime: '10:20', haltMinutes: 5, distanceKm: 359, dayNumber: 1, platform: '7', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'MYS', stationName: 'Mysuru Junction', arrivalTime: '12:20', departureTime: '--', haltMinutes: 0, distanceKm: 497, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 11. Howrah - New Jalpaiguri Vande Bharat Express (Eastern / Northeast Gateway)
  {
    trainNumber: '22301',
    trainName: 'Howrah - New Jalpaiguri Vande Bharat Express',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata / Howrah', state: 'West Bengal', platforms: 23 },
    toStation: { code: 'NJP', name: 'New Jalpaiguri (Darjeeling & Sikkim Gateway)', city: 'Siliguri', state: 'West Bengal', platforms: 8 },
    departureTime: '05:55',
    arrivalTime: '13:25',
    duration: '7h 30m',
    runningDays: ['MON', 'TUE', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 565,
    speedKmh: 110,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'ENG'],
    classes: [
      { coachClass: 'CC', className: 'AC Chair Car', baseFare: 1425, dynamicSurge: 140, currentFare: 1565, status: 'AVAILABLE', seatsCount: 38, totalSeatsInClass: 78, confirmationProbability: 100, tatkalSeatsCount: 15, tatkalFare: 1890, lastUpdated: 'Just now' },
      { coachClass: 'EC', className: 'Exec. Chair Car', baseFare: 2650, dynamicSurge: 225, currentFare: 2875, status: 'AVAILABLE', seatsCount: 12, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 6, tatkalFare: 3250, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'HWH', stationName: 'Howrah Junction', arrivalTime: '--', departureTime: '05:55', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '8', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BHP', stationName: 'Bolpur Shantiniketan', arrivalTime: '07:43', departureTime: '07:45', haltMinutes: 2, distanceKm: 146, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'MLDT', stationName: 'Malda Town', arrivalTime: '10:32', departureTime: '10:35', haltMinutes: 3, distanceKm: 332, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'KNE', stationName: 'Kishanganj', arrivalTime: '12:26', departureTime: '12:28', haltMinutes: 2, distanceKm: 477, dayNumber: 1, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NJP', stationName: 'New Jalpaiguri', arrivalTime: '13:25', departureTime: '--', haltMinutes: 0, distanceKm: 565, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 12. Howrah - Puri Vande Bharat Express (East Coast Pilgrimage)
  {
    trainNumber: '22895',
    trainName: 'Howrah - Puri Vande Bharat Express',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata / Howrah', state: 'West Bengal', platforms: 23 },
    toStation: { code: 'PURI', name: 'Puri (Jagannath Dham)', city: 'Puri', state: 'Odisha', platforms: 8 },
    departureTime: '06:10',
    arrivalTime: '12:35',
    duration: '6h 25m',
    runningDays: ['MON', 'TUE', 'WED', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 500,
    speedKmh: 112,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'ENG'],
    classes: [
      { coachClass: 'CC', className: 'AC Chair Car', baseFare: 1190, dynamicSurge: 120, currentFare: 1310, status: 'AVAILABLE', seatsCount: 44, totalSeatsInClass: 78, confirmationProbability: 100, tatkalSeatsCount: 16, tatkalFare: 1620, lastUpdated: 'Just now' },
      { coachClass: 'EC', className: 'Exec. Chair Car', baseFare: 2240, dynamicSurge: 190, currentFare: 2430, status: 'AVAILABLE', seatsCount: 14, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 6, tatkalFare: 2790, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'HWH', stationName: 'Howrah Junction', arrivalTime: '--', departureTime: '06:10', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '22', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'KGP', stationName: 'Kharagpur Junction', arrivalTime: '07:40', departureTime: '07:42', haltMinutes: 2, distanceKm: 116, dayNumber: 1, platform: '5', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BLS', stationName: 'Balasore', arrivalTime: '09:03', departureTime: '09:05', haltMinutes: 2, distanceKm: 232, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'CTC', stationName: 'Cuttack Junction', arrivalTime: '10:55', departureTime: '10:57', haltMinutes: 2, distanceKm: 409, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BBS', stationName: 'Bhubaneswar', arrivalTime: '11:22', departureTime: '11:26', haltMinutes: 4, distanceKm: 437, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'PURI', stationName: 'Puri', arrivalTime: '12:35', departureTime: '--', haltMinutes: 0, distanceKm: 500, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 13. Secunderabad - Tirupati Vande Bharat Express (South Central Railway)
  {
    trainNumber: '20701',
    trainName: 'Secunderabad - Tirupati Vande Bharat Express',
    type: 'VANDE_BHARAT',
    fromStation: { code: 'SC', name: 'Secunderabad Junction', city: 'Hyderabad', state: 'Telangana', platforms: 10 },
    toStation: { code: 'TPTY', name: 'Tirupati Main', city: 'Tirupati', state: 'Andhra Pradesh', platforms: 6 },
    departureTime: '06:10',
    arrivalTime: '14:29',
    duration: '8h 19m',
    runningDays: ['MON', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm: 662,
    speedKmh: 110,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'C10', 'C11', 'C12', 'ENG'],
    classes: [
      { coachClass: 'CC', className: 'AC Chair Car', baseFare: 1520, dynamicSurge: 160, currentFare: 1680, status: 'AVAILABLE', seatsCount: 52, totalSeatsInClass: 78, confirmationProbability: 100, tatkalSeatsCount: 18, tatkalFare: 2010, lastUpdated: 'Just now' },
      { coachClass: 'EC', className: 'Exec. Chair Car', baseFare: 2890, dynamicSurge: 240, currentFare: 3130, status: 'AVAILABLE', seatsCount: 16, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 6, tatkalFare: 3550, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'SC', stationName: 'Secunderabad Junction', arrivalTime: '--', departureTime: '06:10', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'NLDA', stationName: 'Nalgonda', arrivalTime: '07:29', departureTime: '07:30', haltMinutes: 1, distanceKm: 110, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'GNT', stationName: 'Guntur Junction', arrivalTime: '09:35', departureTime: '09:40', haltMinutes: 5, distanceKm: 284, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'OGL', stationName: 'Ongole', arrivalTime: '11:09', departureTime: '11:10', haltMinutes: 1, distanceKm: 428, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NLR', stationName: 'Nellore', arrivalTime: '12:29', departureTime: '12:30', haltMinutes: 1, distanceKm: 545, dayNumber: 1, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'TPTY', stationName: 'Tirupati Main', arrivalTime: '14:29', departureTime: '--', haltMinutes: 0, distanceKm: 662, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 14. New Delhi - Dibrugarh Town Rajdhani Express (Pan-India Northeast Corridor across 6 States)
  {
    trainNumber: '12424',
    trainName: 'New Delhi - Dibrugarh Town Rajdhani Express',
    type: 'RAJDHANI',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'DBRG', name: 'Dibrugarh', city: 'Dibrugarh', state: 'Assam', platforms: 4 },
    departureTime: '16:20',
    arrivalTime: '07:00',
    duration: '38h 40m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 2432,
    speedKmh: 95,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'PC', 'GRD'],
    classes: [
      { coachClass: '1A', className: '1st Class AC', baseFare: 6420, dynamicSurge: 480, currentFare: 6900, status: 'AVAILABLE', seatsCount: 8, totalSeatsInClass: 24, confirmationProbability: 100, tatkalSeatsCount: 4, tatkalFare: 7600, lastUpdated: 'Just now' },
      { coachClass: '2A', className: '2 Tier AC', baseFare: 3780, dynamicSurge: 420, currentFare: 4200, status: 'AVAILABLE', seatsCount: 24, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 12, tatkalFare: 4890, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 2650, dynamicSurge: 320, currentFare: 2970, status: 'AVAILABLE', seatsCount: 68, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 28, tatkalFare: 3480, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '16:20', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '16', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrivalTime: '21:02', departureTime: '21:07', haltMinutes: 5, distanceKm: 440, dayNumber: 1, platform: '4', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Junction', arrivalTime: '23:08', departureTime: '23:10', haltMinutes: 2, distanceKm: 634, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'DDU', stationName: 'Pt. DD Upadhyaya Junction', arrivalTime: '01:23', departureTime: '01:33', haltMinutes: 10, distanceKm: 787, dayNumber: 2, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'PPTA', stationName: 'Patliputra Junction (Patna)', arrivalTime: '04:15', departureTime: '04:25', haltMinutes: 10, distanceKm: 993, dayNumber: 2, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'BJU', stationName: 'Barauni Junction', arrivalTime: '06:40', departureTime: '06:50', haltMinutes: 10, distanceKm: 1102, dayNumber: 2, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'KIR', stationName: 'Katihar Junction', arrivalTime: '09:30', departureTime: '09:40', haltMinutes: 10, distanceKm: 1281, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NJP', stationName: 'New Jalpaiguri', arrivalTime: '12:45', departureTime: '12:55', haltMinutes: 10, distanceKm: 1463, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'GHY', stationName: 'Guwahati', arrivalTime: '19:35', departureTime: '19:50', haltMinutes: 15, distanceKm: 1872, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'DMV', stationName: 'Dimapur (Nagaland)', arrivalTime: '00:18', departureTime: '00:25', haltMinutes: 7, distanceKm: 2121, dayNumber: 3, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'MXN', stationName: 'Mariani Junction (Jorhat)', arrivalTime: '02:35', departureTime: '02:45', haltMinutes: 10, distanceKm: 2230, dayNumber: 3, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NTSK', stationName: 'New Tinsukia Junction', arrivalTime: '05:45', departureTime: '05:55', haltMinutes: 10, distanceKm: 2386, dayNumber: 3, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'DBRG', stationName: 'Dibrugarh', arrivalTime: '07:00', departureTime: '--', haltMinutes: 0, distanceKm: 2432, dayNumber: 3, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 15. Dibrugarh - Kanyakumari Vivek Superfast Express (India's Longest Train Route - 4,189 km across 9 States)
  {
    trainNumber: '22504',
    trainName: 'Dibrugarh - Kanyakumari Vivek Superfast Express (Longest Route in India)',
    type: 'SUPERFAST',
    fromStation: { code: 'DBRG', name: 'Dibrugarh', city: 'Dibrugarh', state: 'Assam', platforms: 4 },
    toStation: { code: 'CAPE', name: 'Kanyakumari Terminus', city: 'Kanyakumari', state: 'Tamil Nadu', platforms: 3 },
    departureTime: '19:55',
    arrivalTime: '21:55',
    duration: '74h 00m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.7,
    distanceKm: 4189,
    speedKmh: 82,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'B1', 'B2', 'B3', 'B4', 'A1', 'A2', 'PC', 'GRD'],
    classes: [
      { coachClass: '2A', className: '2 Tier AC', baseFare: 4480, dynamicSurge: 0, currentFare: 4480, status: 'AVAILABLE', seatsCount: 18, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 8, tatkalFare: 5200, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 3040, dynamicSurge: 0, currentFare: 3040, status: 'AVAILABLE', seatsCount: 46, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 18, tatkalFare: 3650, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 1185, dynamicSurge: 0, currentFare: 1185, status: 'AVAILABLE', seatsCount: 96, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 36, tatkalFare: 1450, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'DBRG', stationName: 'Dibrugarh', arrivalTime: '--', departureTime: '19:55', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'DMV', stationName: 'Dimapur (Nagaland)', arrivalTime: '02:05', departureTime: '02:12', haltMinutes: 7, distanceKm: 311, dayNumber: 2, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'GHY', stationName: 'Guwahati', arrivalTime: '07:10', departureTime: '07:25', haltMinutes: 15, distanceKm: 560, dayNumber: 2, platform: '3', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'NJP', stationName: 'New Jalpaiguri', arrivalTime: '15:05', departureTime: '15:15', haltMinutes: 10, distanceKm: 969, dayNumber: 2, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'ASN', stationName: 'Asansol Junction', arrivalTime: '00:55', departureTime: '01:00', haltMinutes: 5, distanceKm: 1528, dayNumber: 3, platform: '5', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'KGP', stationName: 'Kharagpur Junction', arrivalTime: '05:05', departureTime: '05:15', haltMinutes: 10, distanceKm: 1756, dayNumber: 3, platform: '6', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BBS', stationName: 'Bhubaneswar', arrivalTime: '10:35', departureTime: '10:40', haltMinutes: 5, distanceKm: 2077, dayNumber: 3, platform: '3', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'VSKP', stationName: 'Visakhapatnam Junction', arrivalTime: '18:05', departureTime: '18:25', haltMinutes: 20, distanceKm: 2519, dayNumber: 3, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BZA', stationName: 'Vijayawada Junction', arrivalTime: '00:10', departureTime: '00:20', haltMinutes: 10, distanceKm: 2869, dayNumber: 4, platform: '6', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'KPD', stationName: 'Katpadi Junction (Vellore)', arrivalTime: '07:45', departureTime: '07:50', haltMinutes: 5, distanceKm: 3340, dayNumber: 4, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'CBE', stationName: 'Coimbatore Junction', arrivalTime: '13:30', departureTime: '13:35', haltMinutes: 5, distanceKm: 3705, dayNumber: 4, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'ERS', stationName: 'Ernakulam Town (Kochi)', arrivalTime: '17:05', departureTime: '17:10', haltMinutes: 5, distanceKm: 3902, dayNumber: 4, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'TVC', stationName: 'Thiruvananthapuram Central', arrivalTime: '20:10', departureTime: '20:15', haltMinutes: 5, distanceKm: 4108, dayNumber: 4, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'CAPE', stationName: 'Kanyakumari Terminus', arrivalTime: '21:55', departureTime: '--', haltMinutes: 0, distanceKm: 4189, dayNumber: 4, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 16. SMVD Katra - Kanyakumari Himsagar Express (12 States North-to-South Trans-India)
  {
    trainNumber: '16318',
    trainName: 'SMVD Katra - Kanyakumari Himsagar Express (12-State Corridor)',
    type: 'MAIL_EXPRESS',
    fromStation: { code: 'SVDK', name: 'Shri Mata Vaishno Devi Katra', city: 'Katra / Jammu', state: 'Jammu and Kashmir', platforms: 4 },
    toStation: { code: 'CAPE', name: 'Kanyakumari Terminus', city: 'Kanyakumari', state: 'Tamil Nadu', platforms: 3 },
    departureTime: '22:30',
    arrivalTime: '22:30',
    duration: '72h 00m',
    runningDays: ['MON', 'THU'],
    pantryAvailable: true,
    onTimeRating: 4.6,
    distanceKm: 3788,
    speedKmh: 76,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'B1', 'B2', 'B3', 'B4', 'B5', 'A1', 'A2', 'PC', 'GRD'],
    classes: [
      { coachClass: '2A', className: '2 Tier AC', baseFare: 4120, dynamicSurge: 0, currentFare: 4120, status: 'AVAILABLE', seatsCount: 16, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 8, tatkalFare: 4780, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 2810, dynamicSurge: 0, currentFare: 2810, status: 'AVAILABLE', seatsCount: 52, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 20, tatkalFare: 3390, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 1090, dynamicSurge: 0, currentFare: 1090, status: 'AVAILABLE', seatsCount: 110, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 38, tatkalFare: 1340, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'SVDK', stationName: 'Shri Mata Vaishno Devi Katra', arrivalTime: '--', departureTime: '22:30', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'JAT', stationName: 'Jammu Tawi', arrivalTime: '00:10', departureTime: '00:20', haltMinutes: 10, distanceKm: 78, dayNumber: 2, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'LDH', stationName: 'Ludhiana Junction', arrivalTime: '05:30', departureTime: '05:40', haltMinutes: 10, distanceKm: 343, dayNumber: 2, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '14:00', departureTime: '14:15', haltMinutes: 15, distanceKm: 655, dayNumber: 2, platform: '3', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrivalTime: '17:20', departureTime: '17:25', haltMinutes: 5, distanceKm: 850, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BPL', stationName: 'Bhopal Junction', arrivalTime: '01:55', departureTime: '02:05', haltMinutes: 10, distanceKm: 1356, dayNumber: 3, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NGP', stationName: 'Nagpur Junction', arrivalTime: '08:15', departureTime: '08:25', haltMinutes: 10, distanceKm: 1746, dayNumber: 3, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BZA', stationName: 'Vijayawada Junction', arrivalTime: '19:15', departureTime: '19:30', haltMinutes: 15, distanceKm: 2418, dayNumber: 3, platform: '5', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'CBE', stationName: 'Coimbatore Junction', arrivalTime: '09:30', departureTime: '09:35', haltMinutes: 5, distanceKm: 3304, dayNumber: 4, platform: '3', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'TVC', stationName: 'Thiruvananthapuram Central', arrivalTime: '20:30', departureTime: '20:35', haltMinutes: 5, distanceKm: 3701, dayNumber: 4, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'CAPE', stationName: 'Kanyakumari Terminus', arrivalTime: '22:30', departureTime: '--', haltMinutes: 0, distanceKm: 3788, dayNumber: 4, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 17. Shalimar Howrah - MGR Chennai Central Coromandel Express (East Coast Trunk)
  {
    trainNumber: '12841',
    trainName: 'Shalimar Howrah - MGR Chennai Central Coromandel Express',
    type: 'SUPERFAST',
    fromStation: { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata / Howrah', state: 'West Bengal', platforms: 23 },
    toStation: { code: 'MAS', name: 'MGR Chennai Central', city: 'Chennai', state: 'Tamil Nadu', platforms: 17 },
    departureTime: '15:20',
    arrivalTime: '16:50',
    duration: '25h 30m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 1659,
    speedKmh: 92,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'PC', 'GRD'],
    classes: [
      { coachClass: '1A', className: '1st Class AC', baseFare: 4380, dynamicSurge: 0, currentFare: 4380, status: 'AVAILABLE', seatsCount: 6, totalSeatsInClass: 24, confirmationProbability: 100, tatkalSeatsCount: 4, tatkalFare: 5100, lastUpdated: 'Just now' },
      { coachClass: '2A', className: '2 Tier AC', baseFare: 2560, dynamicSurge: 0, currentFare: 2560, status: 'AVAILABLE', seatsCount: 22, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 10, tatkalFare: 3090, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 1745, dynamicSurge: 0, currentFare: 1745, status: 'AVAILABLE', seatsCount: 54, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 24, tatkalFare: 2180, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 685, dynamicSurge: 0, currentFare: 685, status: 'AVAILABLE', seatsCount: 88, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 34, tatkalFare: 890, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'HWH', stationName: 'Howrah Junction', arrivalTime: '--', departureTime: '15:20', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '21', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'KGP', stationName: 'Kharagpur Junction', arrivalTime: '17:00', departureTime: '17:05', haltMinutes: 5, distanceKm: 116, dayNumber: 1, platform: '6', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BBS', stationName: 'Bhubaneswar', arrivalTime: '21:55', departureTime: '22:00', haltMinutes: 5, distanceKm: 437, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'VSKP', stationName: 'Visakhapatnam Junction', arrivalTime: '04:10', departureTime: '04:30', haltMinutes: 20, distanceKm: 879, dayNumber: 2, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BZA', stationName: 'Vijayawada Junction', arrivalTime: '09:50', departureTime: '10:00', haltMinutes: 10, distanceKm: 1229, dayNumber: 2, platform: '5', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'MAS', stationName: 'MGR Chennai Central', arrivalTime: '16:50', departureTime: '--', haltMinutes: 0, distanceKm: 1659, dayNumber: 2, platform: '5', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 18. Howrah - CSMT Mumbai Gitanjali Superfast Express (East-West Trunk)
  {
    trainNumber: '12860',
    trainName: 'Howrah - CSMT Mumbai Gitanjali Superfast Express',
    type: 'SUPERFAST',
    fromStation: { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata / Howrah', state: 'West Bengal', platforms: 23 },
    toStation: { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 18 },
    departureTime: '13:50',
    arrivalTime: '21:20',
    duration: '31h 30m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.7,
    distanceKm: 1968,
    speedKmh: 88,
    coachComposition: ['ENG', 'A1', 'A2', 'B1', 'B2', 'B3', 'B4', 'B5', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'PC', 'GRD'],
    classes: [
      { coachClass: '2A', className: '2 Tier AC', baseFare: 2890, dynamicSurge: 0, currentFare: 2890, status: 'AVAILABLE', seatsCount: 20, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 10, tatkalFare: 3450, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 1980, dynamicSurge: 0, currentFare: 1980, status: 'AVAILABLE', seatsCount: 48, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 22, tatkalFare: 2450, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 765, dynamicSurge: 0, currentFare: 765, status: 'AVAILABLE', seatsCount: 104, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 38, tatkalFare: 990, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'HWH', stationName: 'Howrah Junction', arrivalTime: '--', departureTime: '13:50', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '21', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'TATA', stationName: 'Tatanagar Junction (Jamshedpur)', arrivalTime: '17:38', departureTime: '17:43', haltMinutes: 5, distanceKm: 250, dayNumber: 1, platform: '3', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'ROU', stationName: 'Rourkela Junction', arrivalTime: '20:05', departureTime: '20:10', haltMinutes: 5, distanceKm: 413, dayNumber: 1, platform: '4', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BSP', stationName: 'Bilaspur Junction', arrivalTime: '00:15', departureTime: '00:25', haltMinutes: 10, distanceKm: 719, dayNumber: 2, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'R', stationName: 'Raipur Junction', arrivalTime: '02:05', departureTime: '02:10', haltMinutes: 5, distanceKm: 830, dayNumber: 2, platform: '5', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'NGP', stationName: 'Nagpur Junction', arrivalTime: '07:20', departureTime: '07:25', haltMinutes: 5, distanceKm: 1131, dayNumber: 2, platform: '3', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BSL', stationName: 'Bhusaval Junction', arrivalTime: '13:20', departureTime: '13:25', haltMinutes: 5, distanceKm: 1524, dayNumber: 2, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NK', stationName: 'Nashik Road', arrivalTime: '16:50', departureTime: '16:55', haltMinutes: 5, distanceKm: 1781, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'CSMT', stationName: 'Chhatrapati Shivaji Maharaj Terminus', arrivalTime: '21:20', departureTime: '--', haltMinutes: 0, distanceKm: 1968, dayNumber: 2, platform: '18', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 19. New Delhi - MGR Chennai Central Tamil Nadu Express (Grand Trunk Corridor)
  {
    trainNumber: '12622',
    trainName: 'New Delhi - MGR Chennai Central Tamil Nadu Express',
    type: 'SUPERFAST',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'MAS', name: 'MGR Chennai Central', city: 'Chennai', state: 'Tamil Nadu', platforms: 17 },
    departureTime: '21:05',
    arrivalTime: '06:35',
    duration: '33h 30m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 2182,
    speedKmh: 92,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'PC', 'GRD'],
    classes: [
      { coachClass: '1A', className: '1st Class AC', baseFare: 5250, dynamicSurge: 0, currentFare: 5250, status: 'AVAILABLE', seatsCount: 8, totalSeatsInClass: 24, confirmationProbability: 100, tatkalSeatsCount: 4, tatkalFare: 6100, lastUpdated: 'Just now' },
      { coachClass: '2A', className: '2 Tier AC', baseFare: 3090, dynamicSurge: 0, currentFare: 3090, status: 'AVAILABLE', seatsCount: 24, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 10, tatkalFare: 3680, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 2110, dynamicSurge: 0, currentFare: 2110, status: 'AVAILABLE', seatsCount: 58, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 24, tatkalFare: 2590, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 815, dynamicSurge: 0, currentFare: 815, status: 'AVAILABLE', seatsCount: 112, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 40, tatkalFare: 1040, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '--', departureTime: '21:05', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '9', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrivalTime: '23:30', departureTime: '23:35', haltMinutes: 5, distanceKm: 195, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'GWL', stationName: 'Gwalior Junction', arrivalTime: '01:02', departureTime: '01:04', haltMinutes: 2, distanceKm: 313, dayNumber: 2, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'VGLJ', stationName: 'Virangana Lakshmibai Jhansi', arrivalTime: '02:35', departureTime: '02:43', haltMinutes: 8, distanceKm: 411, dayNumber: 2, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BPL', stationName: 'Bhopal Junction', arrivalTime: '06:45', departureTime: '06:55', haltMinutes: 10, distanceKm: 702, dayNumber: 2, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'ET', stationName: 'Itarsi Junction', arrivalTime: '08:25', departureTime: '08:30', haltMinutes: 5, distanceKm: 794, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NGP', stationName: 'Nagpur Junction', arrivalTime: '13:05', departureTime: '13:10', haltMinutes: 5, distanceKm: 1091, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'WL', stationName: 'Warangal', arrivalTime: '19:23', departureTime: '19:25', haltMinutes: 2, distanceKm: 1545, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BZA', stationName: 'Vijayawada Junction', arrivalTime: '23:05', departureTime: '23:15', haltMinutes: 10, distanceKm: 1751, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'MAS', stationName: 'MGR Chennai Central', arrivalTime: '06:35', departureTime: '--', haltMinutes: 0, distanceKm: 2182, dayNumber: 3, platform: '4', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 20. Darbhanga - Anand Vihar Amrit Bharat Push-Pull Express (Bihar - UP - Delhi)
  {
    trainNumber: '15567',
    trainName: 'Darbhanga - Anand Vihar Terminal Amrit Bharat Express (via Ayodhya Dham)',
    type: 'MAIL_EXPRESS',
    fromStation: { code: 'DBG', name: 'Darbhanga Junction', city: 'Darbhanga', state: 'Bihar', platforms: 6 },
    toStation: { code: 'ANVT', name: 'Anand Vihar Terminal', city: 'New Delhi', state: 'Delhi', platforms: 7 },
    departureTime: '15:00',
    arrivalTime: '12:35',
    duration: '21h 35m',
    runningDays: ['MON', 'THU'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 1137,
    speedKmh: 95,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12', 'GEN', 'ENG'],
    classes: [
      { coachClass: 'SL', className: 'Amrit Bharat LHB Sleeper', baseFare: 610, dynamicSurge: 0, currentFare: 610, status: 'AVAILABLE', seatsCount: 148, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 48, tatkalFare: 790, lastUpdated: 'Just now' },
      { coachClass: '2S', className: 'Second Sitting', baseFare: 325, dynamicSurge: 0, currentFare: 325, status: 'AVAILABLE', seatsCount: 112, totalSeatsInClass: 108, confirmationProbability: 100, tatkalSeatsCount: 36, tatkalFare: 420, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'DBG', stationName: 'Darbhanga Junction', arrivalTime: '--', departureTime: '15:00', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'SMI', stationName: 'Sitamarhi Junction', arrivalTime: '16:25', departureTime: '16:30', haltMinutes: 5, distanceKm: 68, dayNumber: 1, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'RXL', stationName: 'Raxaul Junction', arrivalTime: '18:10', departureTime: '18:15', haltMinutes: 5, distanceKm: 151, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'GKP', stationName: 'Gorakhpur Junction', arrivalTime: '22:50', departureTime: '23:00', haltMinutes: 10, distanceKm: 356, dayNumber: 1, platform: '2', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'AY', stationName: 'Ayodhya Dham Junction', arrivalTime: '02:30', departureTime: '02:35', haltMinutes: 5, distanceKm: 515, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrivalTime: '06:35', departureTime: '06:40', haltMinutes: 5, distanceKm: 708, dayNumber: 2, platform: '5', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'ALJN', stationName: 'Aligarh Junction', arrivalTime: '10:15', departureTime: '10:17', haltMinutes: 2, distanceKm: 1018, dayNumber: 2, platform: '3', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'ANVT', stationName: 'Anand Vihar Terminal', arrivalTime: '12:35', departureTime: '--', haltMinutes: 0, distanceKm: 1137, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 21. Sealdah - Agartala Kanchanjungha Express (Northeast Tripura & Barak Valley)
  {
    trainNumber: '13173',
    trainName: 'Sealdah - Agartala Kanchanjungha Express',
    type: 'MAIL_EXPRESS',
    fromStation: { code: 'SDAH', name: 'Sealdah Terminus', city: 'Kolkata', state: 'West Bengal', platforms: 21 },
    toStation: { code: 'AGTL', name: 'Agartala Terminus', city: 'Agartala', state: 'Tripura', platforms: 4 },
    departureTime: '06:50',
    arrivalTime: '20:15',
    duration: '37h 25m',
    runningDays: ['TUE', 'THU', 'FRI', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.6,
    distanceKm: 1556,
    speedKmh: 76,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'B1', 'B2', 'B3', 'B4', 'A1', 'PC', 'GRD'],
    classes: [
      { coachClass: '2A', className: '2 Tier AC', baseFare: 2450, dynamicSurge: 0, currentFare: 2450, status: 'AVAILABLE', seatsCount: 16, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 8, tatkalFare: 2990, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 1690, dynamicSurge: 0, currentFare: 1690, status: 'AVAILABLE', seatsCount: 44, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 18, tatkalFare: 2110, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 645, dynamicSurge: 0, currentFare: 645, status: 'AVAILABLE', seatsCount: 92, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 34, tatkalFare: 840, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'SDAH', stationName: 'Sealdah Terminus', arrivalTime: '--', departureTime: '06:50', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '9', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'BHP', stationName: 'Bolpur Shantiniketan', arrivalTime: '09:32', departureTime: '09:37', haltMinutes: 5, distanceKm: 153, dayNumber: 1, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'MLDT', stationName: 'Malda Town', arrivalTime: '13:30', departureTime: '13:40', haltMinutes: 10, distanceKm: 339, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'NJP', stationName: 'New Jalpaiguri', arrivalTime: '18:15', departureTime: '18:25', haltMinutes: 10, distanceKm: 572, dayNumber: 1, platform: '3', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'GHY', stationName: 'Guwahati', arrivalTime: '03:55', departureTime: '04:10', haltMinutes: 15, distanceKm: 981, dayNumber: 2, platform: '4', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NHGJ', stationName: 'New Haflong', arrivalTime: '09:35', departureTime: '09:40', haltMinutes: 5, distanceKm: 1236, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BPB', stationName: 'Badarpur Junction', arrivalTime: '12:20', departureTime: '12:30', haltMinutes: 10, distanceKm: 1310, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'DMR', stationName: 'Dharmanagar (Tripura)', arrivalTime: '15:30', departureTime: '15:35', haltMinutes: 5, distanceKm: 1416, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'AGTL', stationName: 'Agartala Terminus', arrivalTime: '20:15', departureTime: '--', haltMinutes: 0, distanceKm: 1556, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  },
  // 22. Ernakulam - Hazrat Nizamuddin Mangala Lakshadweep Superfast Express (Kerala - Goa - Maharashtra - MP - Delhi)
  {
    trainNumber: '12617',
    trainName: 'Ernakulam - H. Nizamuddin Mangala Lakshadweep Superfast Express',
    type: 'SUPERFAST',
    fromStation: { code: 'ERS', name: 'Ernakulam Junction (Kochi)', city: 'Kochi', state: 'Kerala', platforms: 6 },
    toStation: { code: 'NZM', name: 'Hazrat Nizamuddin', city: 'New Delhi', state: 'Delhi', platforms: 9 },
    departureTime: '13:25',
    arrivalTime: '13:20',
    duration: '47h 55m',
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm: 2761,
    speedKmh: 86,
    coachComposition: ['ENG', 'A1', 'A2', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'PC', 'GRD'],
    classes: [
      { coachClass: '2A', className: '2 Tier AC', baseFare: 3690, dynamicSurge: 0, currentFare: 3690, status: 'AVAILABLE', seatsCount: 22, totalSeatsInClass: 52, confirmationProbability: 100, tatkalSeatsCount: 10, tatkalFare: 4320, lastUpdated: 'Just now' },
      { coachClass: '3A', className: '3 Tier AC', baseFare: 2540, dynamicSurge: 0, currentFare: 2540, status: 'AVAILABLE', seatsCount: 54, totalSeatsInClass: 72, confirmationProbability: 100, tatkalSeatsCount: 24, tatkalFare: 3090, lastUpdated: 'Just now' },
      { coachClass: 'SL', className: 'Sleeper Class', baseFare: 970, dynamicSurge: 0, currentFare: 970, status: 'AVAILABLE', seatsCount: 108, totalSeatsInClass: 80, confirmationProbability: 100, tatkalSeatsCount: 40, tatkalFare: 1220, lastUpdated: 'Just now' }
    ],
    halts: [
      { stationCode: 'ERS', stationName: 'Ernakulam Junction (Kochi)', arrivalTime: '--', departureTime: '13:25', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'CLT', stationName: 'Kozhikode (Calicut)', arrivalTime: '17:42', departureTime: '17:45', haltMinutes: 3, distanceKm: 193, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'MAJN', stationName: 'Mangaluru Junction', arrivalTime: '22:25', departureTime: '22:35', haltMinutes: 10, distanceKm: 413, dayNumber: 1, platform: '2', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'UD', stationName: 'Udupi', arrivalTime: '23:44', departureTime: '23:46', haltMinutes: 2, distanceKm: 494, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: 'MAO', stationName: 'Madgaon Junction (Goa)', arrivalTime: '03:00', departureTime: '03:10', haltMinutes: 10, distanceKm: 765, dayNumber: 2, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: 'RN', stationName: 'Ratnagiri', arrivalTime: '07:35', departureTime: '07:40', haltMinutes: 5, distanceKm: 1101, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'PNVL', stationName: 'Panvel Junction (Navi Mumbai)', arrivalTime: '13:00', departureTime: '13:05', haltMinutes: 5, distanceKm: 1463, dayNumber: 2, platform: '7', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NK', stationName: 'Nashik Road', arrivalTime: '16:50', departureTime: '16:55', haltMinutes: 5, distanceKm: 1650, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'BPL', stationName: 'Bhopal Junction', arrivalTime: '03:35', departureTime: '03:45', haltMinutes: 10, distanceKm: 2292, dayNumber: 3, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrivalTime: '10:25', departureTime: '10:30', haltMinutes: 5, distanceKm: 2573, dayNumber: 3, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', arrivalTime: '13:20', departureTime: '--', haltMinutes: 0, distanceKm: 2761, dayNumber: 3, platform: '4', status: 'UPCOMING', delayMinutes: 0 }
    ]
  }
];

export const SAVED_PASSENGERS: SavedMasterPassenger[] = [
  {
    id: 'p1',
    fullName: 'Rahul Sharma',
    age: 32,
    gender: 'MALE',
    berthPreference: 'LB',
    foodPreference: 'VEG',
    idCardType: 'Aadhaar Card',
    idCardNumber: 'XXXX-XXXX-8921'
  },
  {
    id: 'p2',
    fullName: 'Pooja Sharma',
    age: 29,
    gender: 'FEMALE',
    berthPreference: 'MB',
    foodPreference: 'VEG',
    idCardType: 'Aadhaar Card',
    idCardNumber: 'XXXX-XXXX-4512'
  },
  {
    id: 'p3',
    fullName: 'Rameshwar Sharma (Senior)',
    age: 64,
    gender: 'MALE',
    berthPreference: 'LB',
    foodPreference: 'VEG',
    idCardType: 'Senior Citizen Card',
    idCardNumber: 'SC-982103'
  },
  {
    id: 'p4',
    fullName: 'Ananya Sharma',
    age: 8,
    gender: 'FEMALE',
    berthPreference: 'WS',
    foodPreference: 'NON_VEG',
    idCardType: 'School ID',
    idCardNumber: 'SCH-2024-81'
  }
];

export const INITIAL_BOOKED_TICKETS: BookedTicket[] = [
  {
    pnrNumber: '8492019482',
    transactionId: 'TXN_IRCTC_8829104',
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'BSB', name: 'Varanasi Junction', city: 'Varanasi', state: 'Uttar Pradesh', platforms: 9 },
    journeyDate: '2026-08-28',
    departureTime: '06:00',
    arrivalTime: '14:00',
    duration: '8h 00m',
    coachClass: 'CC',
    quota: 'GN',
    boardingStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    platformNumber: '16',
    chartStatus: 'CHART_PREPARED',
    bookingDate: '2026-08-20',
    qrCodeData: 'IRCTC:8492019482:22436:NDLS-BSB:20260828:C4-24:C4-25',
    coachPosition: 'Engine -> C1 -> C2 -> C3 -> [C4] -> C5 -> E1 -> Guard',
    isTatkal: false,
    isSavedOffline: true,
    passengers: [
      {
        id: 'p1',
        fullName: 'Rahul Sharma',
        age: 32,
        gender: 'MALE',
        berthPreference: 'WS',
        foodPreference: 'VEG',
        allocatedCoach: 'C4',
        allocatedSeat: 24,
        allocatedBerth: 'WS',
        bookingStatus: 'CNF',
        currentStatus: 'CNF / C4-24 / WINDOW'
      },
      {
        id: 'p2',
        fullName: 'Pooja Sharma',
        age: 29,
        gender: 'FEMALE',
        berthPreference: 'MS',
        foodPreference: 'VEG',
        allocatedCoach: 'C4',
        allocatedSeat: 25,
        allocatedBerth: 'MS',
        bookingStatus: 'CNF',
        currentStatus: 'CNF / C4-25 / MIDDLE'
      }
    ],
    payment: {
      method: 'IPAY_UPI',
      transactionId: 'TXN_IRCTC_8829104',
      paymentTime: '2026-08-20 14:32 IST',
      status: 'SUCCESS',
      amount: 3860,
      convenienceFee: 17.70,
      travelInsuranceFee: 0.90,
      gstAmount: 193.00,
      totalPaid: 4071.60
    }
  },
  {
    pnrNumber: '4281903810',
    transactionId: 'TXN_IRCTC_4910283',
    trainNumber: '12952',
    trainName: 'Mumbai Tejas Rajdhani Express',
    fromStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    toStation: { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', platforms: 10 },
    journeyDate: '2026-09-02',
    departureTime: '16:55',
    arrivalTime: '08:35',
    duration: '15h 40m',
    coachClass: '3A',
    quota: 'TQ',
    boardingStation: { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
    platformNumber: '2',
    chartStatus: 'CHART_NOT_PREPARED',
    bookingDate: '2026-08-24',
    qrCodeData: 'IRCTC:4281903810:12952:NDLS-MMCT:20260902:B3-33',
    coachPosition: 'Engine -> H1 -> A1 -> A2 -> B1 -> B2 -> [B3] -> B4 -> PC -> Guard',
    isTatkal: true,
    isSavedOffline: true,
    passengers: [
      {
        id: 'p1',
        fullName: 'Rahul Sharma',
        age: 32,
        gender: 'MALE',
        berthPreference: 'LB',
        foodPreference: 'VEG',
        allocatedCoach: 'B3',
        allocatedSeat: 33,
        allocatedBerth: 'LB',
        bookingStatus: 'CNF',
        currentStatus: 'CNF / B3-33 / LOWER BERTH'
      }
    ],
    payment: {
      method: 'E_WALLET',
      transactionId: 'TXN_IRCTC_4910283',
      paymentTime: '2026-08-24 10:00:24 IST',
      status: 'SUCCESS',
      amount: 2980,
      convenienceFee: 11.80,
      travelInsuranceFee: 0.45,
      gstAmount: 149.00,
      totalPaid: 3141.25
    }
  }
];

// Generates an interactive coach layout model with realistic seats
export function generateCoachSeats(coachClass: CoachClass, coachName: string): SeatInfo[] {
  const seats: SeatInfo[] = [];

  if (coachClass === '1A') {
    // 1st AC: Cabins of 4 berths (A, B, C, D) + Coupes of 2 berths (E, F) -> ~18-24 berths
    const cabins = [
      { id: 'Cabin A (4 Berths)', count: 4, type: 'CB' as BerthPreference },
      { id: 'Cabin B (4 Berths)', count: 4, type: 'CB' as BerthPreference },
      { id: 'Cabin C (4 Berths)', count: 4, type: 'CB' as BerthPreference },
      { id: 'Coupe D (2 Berths)', count: 2, type: 'CP' as BerthPreference },
      { id: 'Coupe E (2 Berths)', count: 2, type: 'CP' as BerthPreference },
      { id: 'Cabin F (4 Berths)', count: 4, type: 'CB' as BerthPreference },
    ];
    let seatNum = 1;
    cabins.forEach((cab, cabIdx) => {
      for (let i = 0; i < cab.count; i++) {
        const isLower = i % 2 === 0;
        const berthType: BerthPreference = isLower ? 'LB' : 'UB';
        const isOccupied = (seatNum * 7) % 5 === 0;
        seats.push({
          id: `${coachName}-${seatNum}`,
          seatNumber: seatNum,
          coachName,
          coachClass,
          berthType: cab.type === 'CP' ? (isLower ? 'LB' : 'UB') : berthType,
          cabinOrBayNumber: cabIdx + 1,
          status: isOccupied ? 'OCCUPIED' : 'AVAILABLE',
          genderReserved: seatNum === 2 ? 'SENIOR' : 'ANY'
        });
        seatNum++;
      }
    });
  } else if (coachClass === '2A') {
    // 2 Tier AC: 6 berths per bay (4 inside bay: LB, UB, LB, UB; 2 side: SL, SU) x 8 bays = 48 berths
    const totalBays = 8;
    for (let bay = 1; bay <= totalBays; bay++) {
      const baseNum = (bay - 1) * 6;
      const bayConfigs: { num: number; berth: BerthPreference; gender?: 'MALE' | 'FEMALE' | 'ANY' }[] = [
        { num: baseNum + 1, berth: 'LB' },
        { num: baseNum + 2, berth: 'UB' },
        { num: baseNum + 3, berth: 'LB' },
        { num: baseNum + 4, berth: 'UB' },
        { num: baseNum + 5, berth: 'SL' },
        { num: baseNum + 6, berth: 'SU' }
      ];
      bayConfigs.forEach((cfg) => {
        const isOccupied = (cfg.num % 3 === 0) || (cfg.num === 14) || (cfg.num === 21);
        const isLadies = cfg.num === 3 || cfg.num === 4;
        seats.push({
          id: `${coachName}-${cfg.num}`,
          seatNumber: cfg.num,
          coachName,
          coachClass,
          berthType: cfg.berth,
          cabinOrBayNumber: bay,
          status: isOccupied ? 'OCCUPIED' : (isLadies ? 'LADIES' : 'AVAILABLE')
        });
      });
    }
  } else if (coachClass === '3A' || coachClass === 'SL') {
    // 3 Tier AC / Sleeper: 8 berths per bay (6 main: LB, MB, UB, LB, MB, UB; 2 side: SL, SU) x 9 bays = 72 berths
    const totalBays = 9;
    for (let bay = 1; bay <= totalBays; bay++) {
      const baseNum = (bay - 1) * 8;
      const bayConfigs: { num: number; berth: BerthPreference }[] = [
        { num: baseNum + 1, berth: 'LB' },
        { num: baseNum + 2, berth: 'MB' },
        { num: baseNum + 3, berth: 'UB' },
        { num: baseNum + 4, berth: 'LB' },
        { num: baseNum + 5, berth: 'MB' },
        { num: baseNum + 6, berth: 'UB' },
        { num: baseNum + 7, berth: 'SL' },
        { num: baseNum + 8, berth: 'SU' }
      ];
      bayConfigs.forEach((cfg) => {
        const isOccupied = (cfg.num % 4 === 0) || (cfg.num === 17) || (cfg.num === 33) || (cfg.num === 45);
        const isSenior = cfg.berth === 'LB' && (bay === 1 || bay === 2);
        seats.push({
          id: `${coachName}-${cfg.num}`,
          seatNumber: cfg.num,
          coachName,
          coachClass,
          berthType: cfg.berth,
          cabinOrBayNumber: bay,
          status: isOccupied ? 'OCCUPIED' : (isSenior ? 'SENIOR' : 'AVAILABLE')
        });
      });
    }
  } else if (coachClass === '3E') {
    // 3 AC Economy: 9 berths per bay (6 main + 3 side: SL, Side Middle, Side Upper) x 9 bays = 81 berths
    const totalBays = 9;
    for (let bay = 1; bay <= totalBays; bay++) {
      const baseNum = (bay - 1) * 9;
      const bayConfigs: { num: number; berth: BerthPreference }[] = [
        { num: baseNum + 1, berth: 'LB' },
        { num: baseNum + 2, berth: 'MB' },
        { num: baseNum + 3, berth: 'UB' },
        { num: baseNum + 4, berth: 'LB' },
        { num: baseNum + 5, berth: 'MB' },
        { num: baseNum + 6, berth: 'UB' },
        { num: baseNum + 7, berth: 'SL' },
        { num: baseNum + 8, berth: 'SM' },
        { num: baseNum + 9, berth: 'SU' }
      ];
      bayConfigs.forEach((cfg) => {
        const isOccupied = (cfg.num % 3 === 0) || (cfg.num === 19);
        seats.push({
          id: `${coachName}-${cfg.num}`,
          seatNumber: cfg.num,
          coachName,
          coachClass,
          berthType: cfg.berth,
          cabinOrBayNumber: bay,
          status: isOccupied ? 'OCCUPIED' : 'AVAILABLE'
        });
      });
    }
  } else if (coachClass === 'CC' || coachClass === '2S') {
    // AC Chair Car / 2S: 3x2 layout with Window, Middle, Aisle, Aisle, Window -> 75-78 seats
    const rows = 15;
    let sNum = 1;
    for (let row = 1; row <= rows; row++) {
      const rowLayout: { berth: BerthPreference; label: string }[] = [
        { berth: 'WS', label: 'Window' },
        { berth: 'MS', label: 'Middle' },
        { berth: 'AS', label: 'Aisle' },
        { berth: 'AS', label: 'Aisle' },
        { berth: 'WS', label: 'Window' }
      ];
      rowLayout.forEach((item) => {
        const isOccupied = (sNum * 13) % 7 === 0 || sNum === 12 || sNum === 23;
        seats.push({
          id: `${coachName}-${sNum}`,
          seatNumber: sNum,
          coachName,
          coachClass,
          berthType: item.berth,
          cabinOrBayNumber: row,
          status: isOccupied ? 'OCCUPIED' : 'AVAILABLE'
        });
        sNum++;
      });
    }
  } else if (coachClass === 'EC') {
    // Executive Chair Car: 2x2 spacious layout with generous legroom -> 52 seats
    const rows = 13;
    let sNum = 1;
    for (let row = 1; row <= rows; row++) {
      const rowLayout: { berth: BerthPreference; label: string }[] = [
        { berth: 'WS', label: 'Window' },
        { berth: 'AS', label: 'Aisle' },
        { berth: 'AS', label: 'Aisle' },
        { berth: 'WS', label: 'Window' }
      ];
      rowLayout.forEach((item) => {
        const isOccupied = (sNum % 5 === 0);
        seats.push({
          id: `${coachName}-${sNum}`,
          seatNumber: sNum,
          coachName,
          coachClass,
          berthType: item.berth,
          cabinOrBayNumber: row,
          status: isOccupied ? 'OCCUPIED' : 'AVAILABLE'
        });
        sNum++;
      });
    }
  } else if (coachClass === 'EV') {
    // Vistadome Coach: 2x2 360-degree Rotatable Recliner Luxury Seats with Observation Lounge -> 44 seats
    const rows = 11;
    let sNum = 1;
    for (let row = 1; row <= rows; row++) {
      const rowLayout: { berth: BerthPreference; label: string }[] = [
        { berth: 'WS', label: 'Glass View Window' },
        { berth: 'AS', label: 'Aisle Rotatable' },
        { berth: 'AS', label: 'Aisle Rotatable' },
        { berth: 'WS', label: 'Glass View Window' }
      ];
      rowLayout.forEach((item) => {
        const isOccupied = (sNum === 3 || sNum === 7 || sNum === 14 || sNum === 21);
        seats.push({
          id: `${coachName}-${sNum}`,
          seatNumber: sNum,
          coachName,
          coachClass,
          berthType: item.berth,
          cabinOrBayNumber: row,
          status: isOccupied ? 'OCCUPIED' : 'AVAILABLE'
        });
        sNum++;
      });
    }
  }

  return seats;
}

export const BERTH_LABELS: Record<BerthPreference, { label: string; short: string; desc: string }> = {
  LB: { label: 'Lower Berth', short: 'LB', desc: 'Bottom berth with window view, easiest to access' },
  MB: { label: 'Middle Berth', short: 'MB', desc: 'Foldable center berth, quiet sleep at night' },
  UB: { label: 'Upper Berth', short: 'UB', desc: 'Top tier bunk with privacy and undisturbed rest' },
  SL: { label: 'Side Lower', short: 'SL', desc: 'Direct trackside window view with dual table mode' },
  SU: { label: 'Side Upper', short: 'SU', desc: 'Single elevated bunk along corridor' },
  SM: { label: 'Side Middle', short: 'SM', desc: '3E Economy exclusive middle side tier' },
  WS: { label: 'Window Seat', short: 'WS', desc: 'Panoramic track view with personal armrest' },
  AS: { label: 'Aisle Seat', short: 'AS', desc: 'Easy walkway access without disturbing others' },
  MS: { label: 'Middle Seat', short: 'MS', desc: 'Comfort cushioned seat between aisle and window' },
  CP: { label: 'Coupe (2 Berths)', short: 'CP', desc: 'Ultra-private 2-passenger lockable coupe' },
  CB: { label: 'Cabin (4 Berths)', short: 'CB', desc: 'Spacious 4-passenger lockable luxury suite' },
  NONE: { label: 'No Preference', short: 'NP', desc: 'Any available berth allotted by IRCTC' }
};

export const DEMO_USERS: UserProfile[] = [
  {
    username: 'rahul_railway',
    fullName: 'Rahul Sharma',
    email: 'rahul.sharma@irctc.co.in',
    mobile: '+91 98210 98210',
    walletBalance: 5420.0,
    savedMasterPassengersCount: 4,
    aadhaarVerified: true
  },
  {
    username: 'pooja_traveller',
    fullName: 'Pooja Sharma',
    email: 'pooja.s@gmail.com',
    mobile: '+91 98450 12345',
    walletBalance: 3200.0,
    savedMasterPassengersCount: 2,
    aadhaarVerified: true
  }
];

export const SAVED_MASTER_PASSENGERS_SAMPLE: SavedMasterPassenger[] = [
  {
    id: 'p1',
    fullName: 'Rahul Sharma',
    age: 32,
    gender: 'MALE',
    berthPreference: 'LB',
    foodPreference: 'VEG',
    idCardType: 'Aadhaar Card',
    idCardNumber: 'XXXX-XXXX-8921'
  },
  {
    id: 'p2',
    fullName: 'Pooja Sharma',
    age: 29,
    gender: 'FEMALE',
    berthPreference: 'MB',
    foodPreference: 'VEG',
    idCardType: 'Aadhaar Card',
    idCardNumber: 'XXXX-XXXX-4512'
  },
  {
    id: 'p3',
    fullName: 'Rameshwar Sharma',
    age: 64,
    gender: 'MALE',
    berthPreference: 'LB',
    foodPreference: 'VEG',
    idCardType: 'Senior Citizen Card',
    idCardNumber: 'SC-982103'
  },
  {
    id: 'p4',
    fullName: 'Ananya Sharma',
    age: 8,
    gender: 'FEMALE',
    berthPreference: 'WS',
    foodPreference: 'NON_VEG',
    idCardType: 'School ID',
    idCardNumber: 'SCH-2024-81'
  }
];

export const COACHES_MAP: Record<CoachClass, string[]> = {
  '1A': ['H1'],
  '2A': ['A1', 'A2', 'A3'],
  '3A': ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'],
  '3E': ['M1', 'M2', 'M3'],
  'CC': ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'],
  'EC': ['E1', 'E2'],
  'EV': ['EV1'],
  'SL': ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'],
  '2S': ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']
};

export const INITIAL_ALERTS: SeatAlert[] = [
  {
    id: 'alert_1',
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    coachClass: 'CC',
    quota: 'TQ',
    journeyDate: '2026-08-28',
    fromStationCode: 'NDLS',
    toStationCode: 'BSB',
    thresholdSeats: 1,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'alert_2',
    trainNumber: '12952',
    trainName: 'Mumbai Tejas Rajdhani',
    coachClass: '3A',
    quota: 'GN',
    journeyDate: '2026-09-02',
    fromStationCode: 'NDLS',
    toStationCode: 'MMCT',
    thresholdSeats: 2,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export const MOCK_LIVE_STATUSES: Record<string, LiveTrainStatus> = {
  '22436': {
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    currentStation: 'Kanpur Central',
    currentStationCode: 'CNB',
    nextStation: 'Prayagraj Junction',
    nextStationCode: 'PRYJ',
    delayMinutes: 0,
    statusMessage: 'Running on Time',
    currentSpeedKmH: 128,
    lastUpdatedTime: 'Just now (Cell Tower GPS)',
    distanceCoveredKm: 440,
    totalDistanceKm: 759,
    platformNumber: '1',
    haltStationStatuses: [
      {
        stationCode: 'NDLS',
        stationName: 'New Delhi',
        scheduledArrival: '06:00',
        actualArrival: '06:00',
        scheduledDeparture: '06:00',
        actualDeparture: '06:00',
        delayMinutes: 0,
        status: 'DEPARTED',
        platform: '16'
      },
      {
        stationCode: 'CNB',
        stationName: 'Kanpur Central',
        scheduledArrival: '10:08',
        actualArrival: '10:08',
        scheduledDeparture: '10:10',
        actualDeparture: '10:10',
        delayMinutes: 0,
        status: 'CURRENT',
        platform: '1'
      },
      {
        stationCode: 'PRYJ',
        stationName: 'Prayagraj Junction',
        scheduledArrival: '12:08',
        actualArrival: '12:08',
        scheduledDeparture: '12:10',
        actualDeparture: '12:10',
        delayMinutes: 0,
        status: 'UPCOMING',
        platform: '6'
      },
      {
        stationCode: 'BSB',
        stationName: 'Varanasi Junction',
        scheduledArrival: '14:00',
        actualArrival: '14:00',
        scheduledDeparture: '--',
        actualDeparture: '--',
        delayMinutes: 0,
        status: 'UPCOMING',
        platform: '9'
      }
    ]
  },
  '12952': {
    trainNumber: '12952',
    trainName: 'Mumbai Tejas Rajdhani Express',
    currentStation: 'Ratlam Junction',
    currentStationCode: 'RTM',
    nextStation: 'Vadodara Junction',
    nextStationCode: 'BRC',
    delayMinutes: 4,
    statusMessage: 'Running with 4 mins slight delay',
    currentSpeedKmH: 122,
    lastUpdatedTime: '1 min ago (Live GPS)',
    distanceCoveredKm: 733,
    totalDistanceKm: 1386,
    platformNumber: '4',
    haltStationStatuses: [
      {
        stationCode: 'NDLS',
        stationName: 'New Delhi',
        scheduledArrival: '16:55',
        actualArrival: '16:55',
        scheduledDeparture: '16:55',
        actualDeparture: '16:55',
        delayMinutes: 0,
        status: 'DEPARTED',
        platform: '2'
      },
      {
        stationCode: 'KOTA',
        stationName: 'Kota Junction',
        scheduledArrival: '21:30',
        actualArrival: '21:30',
        scheduledDeparture: '21:40',
        actualDeparture: '21:40',
        delayMinutes: 0,
        status: 'DEPARTED',
        platform: '1'
      },
      {
        stationCode: 'RTM',
        stationName: 'Ratlam Junction',
        scheduledArrival: '00:35',
        actualArrival: '00:39',
        scheduledDeparture: '00:38',
        actualDeparture: '00:43',
        delayMinutes: 4,
        status: 'CURRENT',
        platform: '4'
      },
      {
        stationCode: 'BRC',
        stationName: 'Vadodara Junction',
        scheduledArrival: '03:40',
        actualArrival: '03:42',
        scheduledDeparture: '03:50',
        actualDeparture: '03:52',
        delayMinutes: 2,
        status: 'UPCOMING',
        platform: '1'
      },
      {
        stationCode: 'MMCT',
        stationName: 'Mumbai Central',
        scheduledArrival: '08:35',
        actualArrival: '08:35',
        scheduledDeparture: '--',
        actualDeparture: '--',
        delayMinutes: 0,
        status: 'UPCOMING',
        platform: '10'
      }
    ]
  }
};

// Dynamically resolve or synthesize a complete LiveTrainStatus for ANY train moving across India
export function getLiveTrainStatusForAnyTrain(trainNumberOrQuery: string): LiveTrainStatus {
  const q = trainNumberOrQuery.trim();
  if (!q) {
    return MOCK_LIVE_STATUSES['22436'];
  }

  // 1. Check direct MOCK_LIVE_STATUSES
  if (MOCK_LIVE_STATUSES[q]) {
    return MOCK_LIVE_STATUSES[q];
  }

  // 2. Search INITIAL_TRAINS by trainNumber, trainName, or station code
  const qLower = q.toLowerCase();
  const matchedTrain =
    INITIAL_TRAINS.find(t => t.trainNumber === q) ||
    INITIAL_TRAINS.find(
      t =>
        t.trainNumber.includes(q) ||
        t.trainName.toLowerCase().includes(qLower) ||
        t.fromStation.code.toLowerCase() === qLower ||
        t.toStation.code.toLowerCase() === qLower
    );

  if (matchedTrain) {
    const halts = matchedTrain.halts;
    const currentIdx = Math.max(0, Math.min(halts.length - 2, Math.floor(halts.length / 2)));
    const currentHalt = halts[currentIdx] || {
      stationCode: matchedTrain.fromStation.code,
      stationName: matchedTrain.fromStation.name,
      arrivalTime: matchedTrain.departureTime,
      departureTime: matchedTrain.departureTime,
      distanceKm: Math.round(matchedTrain.distanceKm * 0.45),
      platform: '2',
      delayMinutes: 0
    };
    const nextHalt = halts[currentIdx + 1] || {
      stationCode: matchedTrain.toStation.code,
      stationName: matchedTrain.toStation.name,
      arrivalTime: matchedTrain.arrivalTime,
      departureTime: '--',
      distanceKm: matchedTrain.distanceKm,
      platform: '1',
      delayMinutes: 0
    };

    return {
      trainNumber: matchedTrain.trainNumber,
      trainName: matchedTrain.trainName,
      currentStation: currentHalt.stationName,
      currentStationCode: currentHalt.stationCode,
      nextStation: nextHalt.stationName,
      nextStationCode: nextHalt.stationCode,
      delayMinutes: currentHalt.delayMinutes || 0,
      statusMessage:
        (currentHalt.delayMinutes || 0) === 0
          ? 'Running on Time (NTES Live GPS)'
          : `Running with ${currentHalt.delayMinutes} mins slight delay`,
      currentSpeedKmH: matchedTrain.speedKmh || 96,
      lastUpdatedTime: 'Just now (CRIS / NTES Cell Tower GPS)',
      distanceCoveredKm: currentHalt.distanceKm || Math.round(matchedTrain.distanceKm * 0.5),
      totalDistanceKm: matchedTrain.distanceKm,
      platformNumber: currentHalt.platform || '2',
      haltStationStatuses: halts.map((h, idx) => ({
        stationCode: h.stationCode,
        stationName: h.stationName,
        scheduledArrival: h.arrivalTime === '--' ? h.departureTime : h.arrivalTime,
        actualArrival: h.arrivalTime === '--' ? h.departureTime : h.arrivalTime,
        scheduledDeparture: h.departureTime,
        actualDeparture: h.departureTime,
        delayMinutes: h.delayMinutes || 0,
        status: idx < currentIdx ? 'DEPARTED' : idx === currentIdx ? 'CURRENT' : 'UPCOMING',
        platform: h.platform || '1'
      }))
    };
  }

  // 3. Synthesize live GPS status for ANY arbitrary 5-digit Indian Railways train number or name
  const numOnly = q.replace(/\D/g, '').slice(0, 5) || '12650';
  const seed = numOnly.split('').reduce((acc, ch) => acc * 13 + ch.charCodeAt(0), 7);
  const corridors = [
    {
      name: 'Sampark Kranti Superfast Express',
      stops: [
        { code: 'NDLS', name: 'New Delhi', arr: '06:30', dep: '06:30', km: 0, pf: '14' },
        { code: 'AGC', name: 'Agra Cantt', arr: '09:05', dep: '09:10', km: 195, pf: '2' },
        { code: 'VGLJ', name: 'Virangana Lakshmibai Jhansi', arr: '12:15', dep: '12:23', km: 411, pf: '1' },
        { code: 'BPL', name: 'Bhopal Junction', arr: '16:10', dep: '16:20', km: 702, pf: '2' },
        { code: 'NGP', name: 'Nagpur Junction', arr: '21:55', dep: '22:05', km: 1091, pf: '3' },
        { code: 'SC', name: 'Secunderabad Junction', arr: '06:40', dep: '--', km: 1669, pf: '1' }
      ]
    },
    {
      name: 'Pan-India Intercity Superfast Express',
      stops: [
        { code: 'CSMT', name: 'CSMT Mumbai', arr: '07:10', dep: '07:10', km: 0, pf: '16' },
        { code: 'KYN', name: 'Kalyan Junction', arr: '08:02', dep: '08:05', km: 54, pf: '4' },
        { code: 'NK', name: 'Nashik Road', arr: '10:25', dep: '10:30', km: 187, pf: '2' },
        { code: 'BSL', name: 'Bhusaval Junction', arr: '13:55', dep: '14:05', km: 445, pf: '3' },
        { code: 'NGP', name: 'Nagpur Junction', arr: '19:20', dep: '19:30', km: 837, pf: '1' },
        { code: 'HWH', name: 'Howrah Junction', arr: '11:45', dep: '--', km: 1968, pf: '21' }
      ]
    },
    {
      name: 'Purvanchal & Bihar Superfast Express',
      stops: [
        { code: 'ANVT', name: 'Anand Vihar Terminal (Delhi)', arr: '08:15', dep: '08:15', km: 0, pf: '3' },
        { code: 'CNB', name: 'Kanpur Central', arr: '13:30', dep: '13:35', km: 432, pf: '5' },
        { code: 'PRYJ', name: 'Prayagraj Junction', arr: '16:00', dep: '16:05', km: 626, pf: '2' },
        { code: 'DDU', name: 'Pt. DD Upadhyaya Junction', arr: '18:25', dep: '18:35', km: 779, pf: '1' },
        { code: 'PNBE', name: 'Patna Junction', arr: '21:40', dep: '--', km: 991, pf: '4' }
      ]
    }
  ];

  const chosen = corridors[seed % corridors.length];
  const customName = /[a-zA-Z]{3,}/.test(q) ? `${q.toUpperCase()} Express` : `#${numOnly} ${chosen.name}`;
  const midIdx = 2;

  return {
    trainNumber: numOnly,
    trainName: customName,
    currentStation: chosen.stops[midIdx].name,
    currentStationCode: chosen.stops[midIdx].code,
    nextStation: chosen.stops[midIdx + 1].name,
    nextStationCode: chosen.stops[midIdx + 1].code,
    delayMinutes: 0,
    statusMessage: 'Running on Time (NTES Pan-India Live Radar)',
    currentSpeedKmH: 98 + (seed % 22),
    lastUpdatedTime: 'Just now (CRIS NTES Satellite & Tower GPS)',
    distanceCoveredKm: chosen.stops[midIdx].km,
    totalDistanceKm: chosen.stops[chosen.stops.length - 1].km,
    platformNumber: chosen.stops[midIdx].pf,
    haltStationStatuses: chosen.stops.map((st, idx) => ({
      stationCode: st.code,
      stationName: st.name,
      scheduledArrival: st.arr,
      actualArrival: st.arr,
      scheduledDeparture: st.dep,
      actualDeparture: st.dep,
      delayMinutes: 0,
      status: idx < midIdx ? 'DEPARTED' : idx === midIdx ? 'CURRENT' : 'UPCOMING',
      platform: st.pf
    }))
  };
}

export const QUOTA_LABELS = {
  GN: { name: 'General Quota (GN)', desc: 'Standard open booking across all classes' },
  TQ: { name: 'Tatkal Quota (TQ)', desc: 'Emergency last-minute quota (Opens 10 AM AC / 11 AM Non-AC)' },
  PT: { name: 'Premium Tatkal (PT)', desc: 'Dynamic surge rate quota with high confirmation rate' },
  LD: { name: 'Ladies Quota (LD)', desc: 'Reserved exclusively for solo female travelers and children' },
  SS: { name: 'Senior Citizen / Lower Berth (SS)', desc: 'Guaranteed lower berth quota for 60+ males & 45+ females' },
  HP: { name: 'Divyang / Persons with Disability (HP)', desc: 'Accessible lower berths with companion allowance' }
};
