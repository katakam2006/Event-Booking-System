# Smart Event Booking System

A full-stack campus event, workshop, hackathon, and assessment booking platform with concurrency-safe seat reservations, QR code check-in, email notifications, scheduled reminders, and digital certificate verification.

## Features

- **Event Discovery & Registration**: Browse events by category, search and paginate listings, view event details, and register solo or in teams.
- **Concurrency-Safe Seat Booking**: Per-event mutex queue (`runWithEventLock`) in the backend serializes simultaneous booking requests to prevent race conditions and overbooking on the last remaining seat.
- **QR Code Tickets & Check-In**: Generates a unique `SE-TICKET-*` QR code on booking and provides an organizer check-in endpoint to mark attendance.
- **Email Notifications & Scheduled Reminders**: Uses Nodemailer (Gmail SMTP when configured, or local JSON transport fallback) for login alerts, booking confirmations, cancellation notices, and daily cron reminders (`node-cron`) for next-day events/tests.
- **Certificate Verification Portal**: Public `/verify/:certId` verification page with downloadable PNG certificates.
- **Database Fallback**: Connects to MySQL (`mysql2`) when configured and automatically falls back to SQLite (`backend/bookings.db`) if MySQL is unavailable.

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript (`frontend/index.html`) served by Express
- **Backend**: Node.js, Express (`express`), `cors`, `dotenv`, `nodemailer`, `node-cron`
- **Database**: SQLite (`sqlite3`) / MySQL (`mysql2`)

## Project Structure

```text
API_Project/
├── backend/
│   ├── db.js                 # MySQL pool + SQLite fallback wrapper
│   ├── emailService.js       # Nodemailer email templates & sender
│   ├── scheduler.js          # Daily cron job for tomorrow's test/event reminders
│   ├── schema.sql            # MySQL database schema & seed data
│   ├── server.js             # Express API server & static frontend host
│   ├── test_concurrency.js   # Simultaneous booking concurrency test script
│   ├── package.json
│   └── .env                  # Environment configuration
├── dataset/
│   ├── bookings.csv
│   ├── dataset.sql
│   ├── events.csv
│   ├── quizzes.csv
│   └── students.csv
├── frontend/
│   └── index.html            # Complete frontend application
└── events_dataset.csv
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)

### Installation & Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/katakam2006/Event-Booking-System.git
   cd Event-Booking-System/backend
   ```

2. Install dependencies (if not already present):
   ```bash
   npm install
   ```

3. Configure `backend/.env` as needed:
   ```env
   PORT=5000
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_SECURE=false
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM="Smart Event Booking System <no-reply@smartevent.com>"
   REMINDER_CRON_SCHEDULE="0 8 * * *"
   ```
   *(If `EMAIL_USER` / `EMAIL_PASS` are left as placeholders, emails use Nodemailer's `jsonTransport` fallback locally.)*

4. Start the server:
   ```bash
   npm start
   ```
   Or with auto-reload during development:
   ```bash
   npm run dev
   ```

5. Open the application in your browser at:
   ```text
   http://localhost:5000
   ```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API health check |
| `POST` | `/api/auth/notify-login` | Send login notification email |
| `GET` | `/api/events` | List events from the database |
| `POST` | `/api/events` | Create a new event |
| `GET` | `/api/dataset/events` | Sample events dataset |
| `GET` | `/api/dataset/certificates` | Sample certificate records |
| `GET` | `/api/bookings` | List all bookings |
| `POST` | `/api/bookings` | Book an event (with concurrency lock & seat check) |
| `POST` | `/api/bookings/cancel` | Cancel a booking (`booking_id` or `event_id` + `student_email`) |
| `POST` | `/api/bookings/:id/cancel` | Cancel a booking by booking ID |
| `POST` | `/api/bookings/check-in` | Mark attendance via QR code or booking ID |
| `GET` | `/verify/:certId` | Public digital certificate verification page |
| `POST` | `/api/reminders/trigger` | Manually trigger next-day reminder emails |
| `POST` | `/api/test/simulate-concurrent-booking` | Simulate simultaneous bookings for 1 remaining seat |
| `POST` | `/api/test/reset-event` | Reset a test event's bookings and seat capacity |

## Concurrency Test

With the server running on `http://localhost:5000`, run:

```bash
cd backend
node test_concurrency.js
```
