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

export const QUOTA_LABELS = {
  GN: { name: 'General Quota (GN)', desc: 'Standard open booking across all classes' },
  TQ: { name: 'Tatkal Quota (TQ)', desc: 'Emergency last-minute quota (Opens 10 AM AC / 11 AM Non-AC)' },
  PT: { name: 'Premium Tatkal (PT)', desc: 'Dynamic surge rate quota with high confirmation rate' },
  LD: { name: 'Ladies Quota (LD)', desc: 'Reserved exclusively for solo female travelers and children' },
  SS: { name: 'Senior Citizen / Lower Berth (SS)', desc: 'Guaranteed lower berth quota for 60+ males & 45+ females' },
  HP: { name: 'Divyang / Persons with Disability (HP)', desc: 'Accessible lower berths with companion allowance' }
};
