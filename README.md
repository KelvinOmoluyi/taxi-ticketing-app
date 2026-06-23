# 🚌 BusGo — Bus Ticketing App
### Implementation Plan | React Native

---

## 1. Project Overview

**BusGo** is a cross-platform mobile application (iOS & Android) built with React Native that allows passengers to search bus routes, book seats, pay for tickets, and manage their travel — all from their phone. The app targets urban commuters and intercity travelers, replacing physical ticket counters with a seamless digital experience.

---

## 2. Problem Statement

Millions of bus travelers face:
- Long queues at physical ticket counters
- No real-time seat availability data
- No way to track buses or get delay alerts
- Paper tickets that can be lost or damaged
- No centralized trip history or refund management

**BusGo solves all of the above.**

---

## 3. Target Users

| User Type | Description |
|---|---|
| **Passenger** | Books tickets, tracks buses, manages trips |
| **Bus Operator** | Manages routes, schedules, seat inventory |
| **Admin** | Manages operators, resolves disputes, analytics |

> *MVP scope covers the Passenger role. Operator and Admin are Phase 2.*

---

## 4. Core Features

### 4.1 Authentication
- Sign up / Login with email & password
- Google OAuth sign-in
- OTP-based phone number verification
- JWT-based session management with refresh tokens
- Forgot password flow

### 4.2 Route Search & Discovery
- Search by origin → destination
- Filter by date, bus type (AC / Non-AC / Sleeper), departure time, price range
- Sort results by price, duration, or departure time
- View operator ratings and reviews
- Show estimated journey duration and number of stops

### 4.3 Seat Selection
- Interactive seat map (visual bus layout)
- Color-coded seat states: Available (green), Booked (red), Selected (blue), Ladies-only (pink)
- Upper/lower berth selection for sleeper buses
- Real-time seat lock (seat held for 10 minutes during checkout)

### 4.4 Booking & Checkout
- Passenger details form (name, age, gender per seat)
- Contact details for ticket delivery
- Booking summary screen with fare breakdown (base fare + taxes + convenience fee)
- Apply promo codes / wallet balance
- Proceed to payment

### 4.5 Payment
- Integration with Stripe (or Paystack for African markets)
- Supported methods: Credit/Debit card, Mobile Money, Wallet top-up
- Payment confirmation screen
- Email + SMS ticket delivery on success
- Failed payment handling with retry

### 4.6 E-Ticket
- Digital ticket with QR code
- Ticket details: PNR number, route, seat(s), boarding point, departure time
- Save to phone / share via WhatsApp or email
- QR scannable by bus conductor for validation

### 4.7 Trip Management
- Upcoming trips
- Past trips with downloadable receipts
- Cancel booking (with refund policy display)
- Reschedule booking

### 4.8 Live Bus Tracking
- Real-time GPS tracking of booked bus on a map (Google Maps / MapBox)
- Estimated arrival time at boarding point
- Push notification when bus is 15 minutes away

### 4.9 Notifications
- Booking confirmation
- Departure reminders (24h and 1h before)
- Delay or cancellation alerts
- Refund status updates

### 4.10 Wallet & Refunds
- In-app wallet to store credits
- Auto-credit on cancellation
- Withdraw wallet balance to bank account
- Transaction history

### 4.11 Reviews & Ratings
- Rate bus operator after completed trip (1–5 stars)
- Leave written review
- View aggregated operator ratings on search results

---

## 5. Screens & Navigation

```
App
├── Onboarding (3 swipeable intro slides)
├── Auth
│   ├── Login
│   ├── Sign Up
│   ├── OTP Verification
│   └── Forgot Password
├── Main (Bottom Tab Navigator)
│   ├── Home
│   │   ├── Search Form
│   │   └── Recent Searches
│   ├── My Trips
│   │   ├── Upcoming
│   │   └── Past
│   ├── Wallet
│   └── Profile
├── Search Results
├── Bus Detail
├── Seat Selection
├── Passenger Details
├── Booking Summary
├── Payment
├── Booking Confirmation
├── E-Ticket (QR)
├── Live Tracking
└── Notifications
```

---

## 6. Tech Stack

### Frontend (React Native)
| Layer | Technology |
|---|---|
| Framework | React Native (Expo managed workflow) |
| Navigation | React Navigation v6 (Stack + Bottom Tabs) |
| State Management | Redux Toolkit + RTK Query |
| UI Components | React Native Paper / NativeWind (Tailwind) |
| Maps | react-native-maps + Google Maps SDK |
| Forms | React Hook Form + Zod validation |
| Animations | React Native Reanimated 3 |
| QR Code | react-native-qrcode-svg |
| Push Notifications | Expo Notifications + Firebase Cloud Messaging |
| Storage | AsyncStorage (local), SecureStore (tokens) |

### Backend (Suggested)
| Layer | Technology |
|---|---|
| Runtime | Node.js (Express) or Supabase Edge Functions |
| Database | PostgreSQL (via Supabase) |
| Auth | Supabase Auth / Firebase Auth |
| Real-time | Supabase Realtime (seat availability) |
| File Storage | Supabase Storage (profile photos, receipts) |
| Payment | Stripe API / Paystack API |
| SMS | Twilio |
| Email | SendGrid |
| Maps/Geocoding | Google Maps Platform |

---

## 7. Database Schema (Key Tables)

```sql
users               -- Passengers, profile info
operators           -- Bus companies
routes              -- Origin, destination, distance
schedules           -- Route + departure time + operator + bus
buses               -- Vehicle info, seat layout, capacity
seats               -- Seat number, type, schedule_id, status
bookings            -- User + schedule + seats + status + PNR
passengers          -- Per-seat passenger details per booking
payments            -- Amount, method, status, booking_id
tickets             -- QR token, booking_id, validation status
reviews             -- User + operator + rating + comment
wallet_transactions -- Credits, debits, refunds per user
notifications       -- User + type + message + read status
```

---

## 8. API Endpoints (REST)

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/verify-otp`
- `POST /auth/refresh-token`

### Search
- `GET /routes/search?from=&to=&date=`
- `GET /schedules/:id`
- `GET /schedules/:id/seats`

### Booking
- `POST /bookings` — Create booking (locks seats)
- `GET /bookings/:id`
- `DELETE /bookings/:id` — Cancel

### Payment
- `POST /payments/initiate`
- `POST /payments/webhook` — Stripe/Paystack webhook

### User
- `GET /users/me`
- `PUT /users/me`
- `GET /users/me/bookings`
- `GET /users/me/wallet`

### Tracking
- `GET /schedules/:id/location` — Real-time GPS

---

## 9. User Flow Walkthrough

### Booking a Ticket (Happy Path)

```
1. User opens app → Home screen
2. Enters: Lagos → Abuja | Date: Dec 20 | 2 Passengers
3. Taps Search → sees list of available buses
4. Selects a bus → views seat map
5. Picks 2 seats → taps Continue
6. Enters passenger details (name, age, gender) for each seat
7. Reviews booking summary + fare breakdown
8. Applies promo code → discount applied
9. Taps Pay Now → redirected to payment screen
10. Pays with card → payment processed
11. Confirmation screen → QR ticket generated
12. Receives email + SMS with ticket
13. On travel day → opens app → E-Ticket screen → conductor scans QR
14. After trip → prompted to rate the operator
```

---

## 10. Security Considerations

- All API calls over HTTPS
- JWT tokens stored in SecureStore (not AsyncStorage)
- Seat locking with TTL (prevents double-booking)
- Payment handled server-side; no card data touches the app
- PII (names, phone numbers) encrypted at rest
- Rate limiting on auth endpoints (brute-force protection)
- QR ticket tokens are single-use and server-validated

---

## 11. Development Phases

### Phase 1 — MVP (8–10 weeks)
- [ ] Auth (email + Google)
- [ ] Route search & results
- [ ] Seat selection
- [ ] Booking + payment (Stripe/Paystack)
- [ ] E-Ticket with QR
- [ ] My Trips (upcoming + past)
- [ ] Push notifications (booking confirmation, reminders)

### Phase 2 — V1.1 (4–6 weeks)
- [ ] Live bus tracking
- [ ] In-app wallet + refunds
- [ ] Reviews & ratings
- [ ] Promo codes
- [ ] Operator dashboard (web)

### Phase 3 — V2.0
- [ ] Multi-language support (i18n)
- [ ] Accessibility (screen reader support)
- [ ] Group booking
- [ ] Loyalty points program
- [ ] Analytics dashboard (Admin)

---

## 12. Testing Strategy

| Type | Tool |
|---|---|
| Unit Tests | Jest + React Native Testing Library |
| Integration Tests | Detox (E2E on device/emulator) |
| API Tests | Postman / Thunder Client |
| Manual QA | Physical devices (Android + iOS) |

**Key test cases:**
- Concurrent seat booking (race condition handling)
- Payment failure + retry flow
- Session expiry + token refresh
- Offline mode (graceful degradation)
- QR validation (valid / expired / already-used)

---

## 13. Folder Structure

```
busgo/
├── src/
│   ├── api/            # RTK Query API slices
│   ├── assets/         # Images, fonts, icons
│   ├── components/     # Reusable UI components
│   │   ├── common/     # Button, Input, Card, etc.
│   │   └── booking/    # SeatMap, TicketCard, etc.
│   ├── navigation/     # Stack, Tab navigators
│   ├── screens/        # One folder per screen
│   ├── store/          # Redux store, slices
│   ├── hooks/          # Custom hooks
│   ├── utils/          # Helpers, formatters
│   └── constants/      # Colors, fonts, config
├── app.json
├── App.tsx
└── package.json
```

---

## 14. Key Challenges & Mitigation

| Challenge | Mitigation Strategy |
|---|---|
| Double-booking (race condition) | Server-side seat locking with TTL + optimistic UI |
| Payment failures | Idempotency keys; pending state until webhook confirms |
| Real-time seat updates | Supabase Realtime / WebSocket subscriptions |
| Offline access to tickets | Cache tickets in AsyncStorage after booking |
| QR fraud | Server-side single-use token validation |
| Map performance on low-end devices | Lazy-load tracking screen; cluster markers |

---

## 15. Success Metrics (KPIs)

- Booking completion rate > 70%
- Average app load time < 2 seconds
- Payment success rate > 95%
- Crash-free session rate > 99%
- User rating ≥ 4.3 stars on app stores

---

*Document version: 1.0 | Prepared for academic review*
