/**
 * Firestore Security Rules Verification Spec (Dirty Dozen Payloads)
 * Maps each adversarial attack scenario to expected PERMISSION_DENIED under firestore.rules.
 */
export const DIRTY_DOZEN_TESTS = [
  { id: 1, name: 'Identity Spoofing on bookedTickets', path: 'bookedTickets/t1', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Shadow Field Injection (isAdmin) on userProfiles', path: 'userProfiles/user_a', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Unverified Email Access', path: 'travelPreferences/user_a', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Cross-User PII Read on userProfiles', path: 'userProfiles/user_b', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Unscoped List Query on bookedTickets', path: 'bookedTickets', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Path ID Poisoning', path: 'seatAlerts/' + 'a'.repeat(140), expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Forged Client Timestamp on seatAlerts', path: 'seatAlerts/a1', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Erasing Occupied Seat in trainSeatInventory', path: 'trainSeatInventory/22436_2026-08-27_C1', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Mass Seat Lockout (>6 seats) in trainSeatInventory', path: 'trainSeatInventory/22436_2026-08-27_C1', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Wallet Balance Inflation (>+25000) on userProfiles', path: 'userProfiles/user_a', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Terminal State Reversal on bookedTickets (CANCELLED->CONFIRMED)', path: 'bookedTickets/t_cancelled', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Passenger Array Overflow (>6) on bookedTickets', path: 'bookedTickets/t2', expected: 'PERMISSION_DENIED' },
] as const;
