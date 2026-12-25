# IRCTC RailConnect — Security Specification & Data Invariants

## 1. Data Invariants

1. **Identity & Verification Gate**: Every read and write requires an authenticated Google account with `request.auth.token.email_verified == true`.
2. **Strict PII Isolation**: `userProfiles`, `bookedTickets`, `seatAlerts`, `masterPassengers`, `customStations`, `travelPreferences`, `savedItineraries`, and `aiChatMessages` are strictly owner-scoped (`userId == request.auth.uid`) for `get`, `list`, `create`, `update`, and `delete`.
3. **Immutable Ownership & Timestamps**: `userId` and `createdAt` can never be changed on update. `createdAt == request.time` on create and `updatedAt == request.time` on update.
4. **Terminal State Locking**: `savedItineraries.status == 'ARCHIVED'` and `bookedTickets.status == 'CANCELLED'` cannot transition back to active states.
5. **Non-Destructive Shared Seat Inventory**: `trainSeatInventory` documents store no PII, disallow `list` and `delete`, enforce strictly monotonic `revision == existing.revision + 1`, prohibit removing any already-occupied seat (`incoming.occupiedSeats.hasAll(existing.occupiedSeats)`), and cap single-booking additions at 6 seats (`<= existing.size() + 6`).
6. **Bounded Wallet Mutations**: `userProfiles.walletBalance` is bounded `[0, 500000]` and single top-ups cannot exceed `+25000`.
7. **Shared Live Train State Integrity**: `liveTrainStates` disallows deletion, requires `isPublic == true`, enforces rule-side `resource.data.isPublic == true` on `list`, and limits booking-count increments to `<= 6` per write.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Identity Spoofing (Ticket Create)**: Creating `bookedTickets/t1` with `userId: "victim_uid"` while authenticated as `attacker_uid` → `PERMISSION_DENIED`.
2. **Shadow Field Injection (User Profile)**: Updating `userProfiles/{uid}` with an undeclared field `isAdmin: true` → `PERMISSION_DENIED`.
3. **Email Verification Spoof**: Accessing any collection with `email_verified: false` → `PERMISSION_DENIED`.
4. **PII Blanket Read**: Calling `get` on `bookedTickets/{otherUsersTicketId}` or `userProfiles/{otherUid}` → `PERMISSION_DENIED`.
5. **Unscoped List Query**: Listing `bookedTickets` or `seatAlerts` without filtering `userId == request.auth.uid` → `PERMISSION_DENIED`.
6. **Path ID Poisoning**: Creating a document with ID exceeding 128 chars or containing invalid characters (`../bad$id`) → `PERMISSION_DENIED`.
7. **Client Timestamp Tampering**: Creating `seatAlerts/a1` with a forged past timestamp instead of `request.time` → `PERMISSION_DENIED`.
8. **Seat Release Sabotage**: Updating `trainSeatInventory/{invKey}` to remove a seat occupied by another passenger → `PERMISSION_DENIED`.
9. **Mass Seat Lockout (Griefing)**: Updating `trainSeatInventory/{invKey}` to claim 20 seats in a single booking transaction → `PERMISSION_DENIED`.
10. **Wallet Inflation Exploit**: Updating `userProfiles/{uid}` to set `walletBalance: 999999` → `PERMISSION_DENIED`.
11. **Terminal State Reversal**: Updating a `CANCELLED` ticket back to `CONFIRMED` or an `ARCHIVED` itinerary back to `ACTIVE` → `PERMISSION_DENIED`.
12. **Oversized Array / Value Poisoning**: Creating `bookedTickets/t2` with 10 passengers (exceeds max 6) or a 10KB `trainName` → `PERMISSION_DENIED`.
