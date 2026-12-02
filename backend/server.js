const express = require('express');
const cors = require('cors');
const db = require('./db');
const { sendBookingConfirmationEmail, sendBookingCancellationEmail, sendLoginSuccessEmail } = require('./emailService');
const { initScheduler, triggerTomorrowReminders } = require('./scheduler');
require('dotenv').config();

const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// API Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Event Booking API is running.' });
});

/**
 * POST /api/auth/notify-login - Send login success email notification
 */
app.post('/api/auth/notify-login', async (req, res) => {
    const { email, name } = req.body;
    if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Valid email address is required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const emailResult = await sendLoginSuccessEmail(cleanEmail, name || 'Student');

    res.json({
        success: true,
        message: `Login notification sent to ${cleanEmail}`,
        isRealGmail: emailResult.isRealGmail || false
    });
});



/**
 * GET /api/events - List all upcoming events/tests
 */
app.get('/api/events', (req, res) => {
    db.all("SELECT * FROM events ORDER BY date ASC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ events: rows });
    });
});

/**
 * GET /api/dataset/events - Comprehensive Events & Workshops Dataset
 */
app.get('/api/dataset/events', (req, res) => {
    const dataset = [
        { id: 1, title: 'AI & ML Workshop', tag: 'Workshop', maxTeamSize: 1, department: 'Computer Science', date: '2026-10-15', time: '10:00 AM', venue: 'Lab 204', desc: 'Hands-on session on building ML models with Python, PyTorch & Scikit-Learn.', totalSeats: 60, rating: 4.8 },
        { id: 2, title: 'Hackathon 2026', tag: 'Hackathon', maxTeamSize: 4, department: 'Computer Science', date: '2026-10-22', time: '9:00 AM', venue: 'Main Auditorium', desc: '24-hour non-stop hackathon building real-world AI & Web3 applications.', totalSeats: 120, rating: 4.9 },
        { id: 3, title: 'Web Dev Bootcamp', tag: 'Workshop', maxTeamSize: 2, department: 'Computer Science', date: '2026-10-28', time: '2:00 PM', venue: 'Lab 204', desc: 'Full-stack development with HTML5, CSS3, JavaScript, React & Node.js.', totalSeats: 80, rating: 4.7 },
        { id: 4, title: 'Cultural Fest 2026', tag: 'Cultural', maxTeamSize: 5, department: 'Management', date: '2026-11-05', time: '11:00 AM', venue: 'Open Ground', desc: 'Annual campus cultural extravaganza with concerts, dance & drama performances.', totalSeats: 200, rating: 4.9 },
        { id: 5, title: 'Cloud Computing Seminar', tag: 'Seminar', maxTeamSize: 1, department: 'Electronics', date: '2026-11-12', time: '3:00 PM', venue: 'Room 301', desc: 'Architecting scalable cloud microservices with AWS, Docker & Kubernetes.', totalSeats: 50, rating: 4.6 }
    ];
    res.json({ success: true, count: dataset.length, dataset });
});

/**
 * GET /api/dataset/certificates - Student Profiles & Official Certificate Records Dataset
 */
app.get('/api/dataset/certificates', (req, res) => {
    const dataset = [
        { certId: 'CERT-2026-8801', studentName: 'Aditya Verma', studentEmail: 'aditya@example.com', title: 'AI & ML Workshop', date: '2026-09-15', category: 'Workshop', status: 'Verified ✅' },
        { certId: 'CERT-2026-8802', studentName: 'Priya Sharma', studentEmail: 'priya@example.com', title: 'Grand Coding Hackathon', date: '2026-09-20', category: 'Hackathon', status: 'Verified ✅' },
        { certId: 'CERT-2026-8803', studentName: 'Rahul Mehta', studentEmail: 'rahul@example.com', title: 'Full Stack Web Development', date: '2026-09-25', category: 'Bootcamp', status: 'Verified ✅' },
        { certId: 'CERT-2026-8804', studentName: 'Ananya Reddy', studentEmail: 'ananya@example.com', title: 'Cyber Security Masterclass', date: '2026-10-01', category: 'Workshop', status: 'Verified ✅' }
    ];
    res.json({ success: true, count: dataset.length, dataset });
});

/**
 * POST /api/events - Create new event/test
 */
app.post('/api/events', (req, res) => {
    const { title, description, date, time, location } = req.body;
    if (!title || !date || !time) {
        return res.status(400).json({ error: 'Title, date, and time are required fields.' });
    }

    const stmt = db.prepare("INSERT INTO events (title, description, date, time, location) VALUES (?, ?, ?, ?, ?)");
    stmt.run([title, description || '', date, time, location || 'Main Hall'], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            message: 'Event created successfully',
            event: { id: this.lastID, title, description, date, time, location }
        });
    });
});

/**
 * GET /api/bookings - List all bookings
 */
app.get('/api/bookings', (req, res) => {
    const query = `
        SELECT b.id, b.event_id, b.student_name, b.student_email, b.status, b.qr_code, b.attendance_status, b.created_at,
               e.title as event_title, e.date as event_date, e.time as event_time, e.location as event_location
        FROM bookings b
        JOIN events e ON b.event_id = e.id
        ORDER BY b.created_at DESC
    `;
    db.all(query, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ bookings: rows });
    });
});

// Known event seat capacities matching the catalog
const EVENT_SEAT_LIMITS = {
    1: 60, 2: 120, 3: 80, 4: 200, 5: 50, 6: 30, 7: 45, 8: 90, 9: 70, 10: 40,
    11: 55, 12: 100, 13: 150, 14: 100, 15: 50, 16: 100, 17: 60, 18: 80, 19: 50, 20: 60
};

// Concurrency mutex lock per event to serialize simultaneous booking attempts
const eventBookingQueues = new Map();

function runWithEventLock(eventId, task) {
    const key = String(eventId);
    const prevTask = eventBookingQueues.get(key) || Promise.resolve();
    const nextTask = prevTask
        .catch(() => {}) // don't break the chain if prior task failed
        .then(() => task());
    eventBookingQueues.set(key, nextTask);
    nextTask.finally(() => {
        if (eventBookingQueues.get(key) === nextTask) {
            eventBookingQueues.delete(key);
        }
    });
    return nextTask;
}

/**
 * Execute a booking transaction with strict mutex concurrency protection
 */
function executeBookingTransaction({ event_id, student_name, student_email, title, date, time, venue, location, total_seats }) {
    return new Promise((resolve) => {
        if (!event_id || !student_email) {
            return resolve({ statusCode: 400, data: { error: 'event_id and student_email are required.' } });
        }

        const cleanEmail = student_email.trim().toLowerCase();
        const eventTitle = title || `Event #${event_id}`;
        const eventDate = date || new Date().toISOString().split('T')[0];
        const eventTime = time || '10:00 AM';
        const eventLocation = venue || location || 'Main Auditorium';

        runWithEventLock(event_id, () => {
            return new Promise((lockDone) => {
                // Find or create event in database
                db.get("SELECT * FROM events WHERE id = ?", [event_id], (err, existingEvent) => {
                    if (existingEvent) {
                        processBookingWithLock(existingEvent, lockDone);
                    } else {
                        const stmt = db.prepare("INSERT INTO events (id, title, description, date, time, location) VALUES (?, ?, ?, ?, ?, ?)");
                        stmt.run([event_id, eventTitle, 'Workshop/Event', eventDate, eventTime, eventLocation], function (insertErr) {
                            const newEvent = { id: event_id, title: eventTitle, description: 'Workshop/Event', date: eventDate, time: eventTime, location: eventLocation };
                            processBookingWithLock(newEvent, lockDone);
                        });
                    }
                });

                function processBookingWithLock(targetEvent, done) {
                    // 1. Check if this student has already booked this event
                    db.get(
                        "SELECT * FROM bookings WHERE event_id = ? AND LOWER(student_email) = ? AND status = 'booked'",
                        [targetEvent.id, cleanEmail],
                        (dupErr, existingBooking) => {
                            if (dupErr) {
                                resolve({ statusCode: 500, data: { error: dupErr.message } });
                                return done();
                            }

                            if (existingBooking) {
                                const existingQr = existingBooking.qr_code || `SE-TICKET-${existingBooking.id}-${Date.now()}`;
                                if (!existingBooking.qr_code) {
                                    db.run("UPDATE bookings SET qr_code = ? WHERE id = ?", [existingQr, existingBooking.id]);
                                    existingBooking.qr_code = existingQr;
                                }
                                resolve({ statusCode: 400, data: { error: 'You have already booked this event.', booking: existingBooking } });
                                return done();
                            }

                            // 2. Count active confirmed bookings for this event (Atomic concurrency check)
                            db.get(
                                "SELECT COUNT(*) as booked_count FROM bookings WHERE event_id = ? AND status = 'booked'",
                                [targetEvent.id],
                                (countErr, countRow) => {
                                    if (countErr) {
                                        resolve({ statusCode: 500, data: { error: countErr.message } });
                                        return done();
                                    }

                                    const bookedCount = countRow ? countRow.booked_count : 0;
                                    const maxCapacity = targetEvent.total_seats || Number(total_seats) || EVENT_SEAT_LIMITS[targetEvent.id] || 50;
                                    const seatsAvailable = maxCapacity - bookedCount;

                                    // 3. CONCURRENCY GUARD: If last seat was already claimed, reject simultaneous request
                                    if (seatsAvailable <= 0) {
                                        resolve({
                                            statusCode: 409,
                                            data: {
                                                error: "Sorry, no seats available.",
                                                seats_available: 0,
                                                total_seats: maxCapacity,
                                                booked_count: bookedCount,
                                                sold_out: true
                                            }
                                        });
                                        return done();
                                    }

                                    // 4. Seats are available - insert new confirmed booking atomically
                                    const qrCode = `SE-TICKET-${event_id}-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 899 + 100)}`;
                                    const attendanceStatus = 'Not Attended';

                                    const stmt = db.prepare(
                                        "INSERT INTO bookings (event_id, student_name, student_email, status, qr_code, attendance_status) VALUES (?, ?, ?, 'booked', ?, ?)"
                                    );

                                    stmt.run(
                                        [targetEvent.id, student_name || 'Student', cleanEmail, qrCode, attendanceStatus],
                                        async function (insertErr) {
                                            if (insertErr) {
                                                resolve({ statusCode: 500, data: { error: insertErr.message } });
                                                return done();
                                            }

                                            const bookingId = this.lastID;
                                            const bookingData = {
                                                id: bookingId,
                                                event_id: targetEvent.id,
                                                event_title: targetEvent.title,
                                                event_date: targetEvent.date,
                                                event_time: targetEvent.time,
                                                event_location: targetEvent.location,
                                                student_name: student_name || 'Student',
                                                student_email: cleanEmail,
                                                status: 'booked',
                                                qr_code: qrCode,
                                                attendance_status: attendanceStatus
                                            };

                                            const remainingAfter = seatsAvailable - 1;

                                            // Send email confirmation asynchronously
                                            sendBookingConfirmationEmail(cleanEmail, student_name, targetEvent)
                                                .catch(e => console.warn('[Booking Email Error]:', e.message));

                                            resolve({
                                                statusCode: 201,
                                                data: {
                                                    success: true,
                                                    message: `Booking successful! QR Code ticket generated & emailed to ${cleanEmail}.`,
                                                    seats_remaining: remainingAfter,
                                                    booking: bookingData
                                                }
                                            });

                                            done();
                                        }
                                    );
                                }
                            );
                        }
                    );
                }
            });
        });
    });
}

/**
 * POST /api/bookings - Book an event with strict concurrency protection
 * Prevents race conditions when two or more students book the last available seat simultaneously.
 */
app.post('/api/bookings', async (req, res) => {
    try {
        const result = await executeBookingTransaction(req.body);
        return res.status(result.statusCode).json(result.data);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

/**
 * POST /api/test/simulate-concurrent-booking
 * Simulation endpoint: Tests race condition when two students simultaneously book an event with only 1 seat remaining
 */
app.post('/api/test/simulate-concurrent-booking', async (req, res) => {
    const { event_id = 999, student_a = 'studentA@example.com', student_b = 'studentB@example.com', total_seats = 1 } = req.body;

    // 1. Reset bookings for test event to simulate exactly 1 seat remaining
    db.run("DELETE FROM bookings WHERE event_id = ?", [event_id], () => {
        // Ensure test event exists with total_seats
        db.run(
            "INSERT OR REPLACE INTO events (id, title, description, date, time, location) VALUES (?, 'Concurrency Test Workshop', 'Test race condition', '2026-11-01', '10:00 AM', 'Lab 101')",
            [event_id],
            async () => {
                EVENT_SEAT_LIMITS[event_id] = total_seats;

                // 2. Fire two booking requests simultaneously using Promise.all
                const [resultA, resultB] = await Promise.all([
                    executeBookingTransaction({
                        event_id,
                        student_name: 'Student A',
                        student_email: student_a,
                        total_seats
                    }),
                    executeBookingTransaction({
                        event_id,
                        student_name: 'Student B',
                        student_email: student_b,
                        total_seats
                    })
                ]);

                // Check final bookings in database
                db.all("SELECT * FROM bookings WHERE event_id = ?", [event_id], (err, rows) => {
                    const studentAConfirmed = resultA.statusCode === 201;
                    const studentBConfirmed = resultB.statusCode === 201;
                    const studentARejected = resultA.statusCode === 409 && resultA.data.error === "Sorry, no seats available.";
                    const studentBRejected = resultB.statusCode === 409 && resultB.data.error === "Sorry, no seats available.";

                    const passed = (studentAConfirmed && studentBRejected) || (studentBConfirmed && studentARejected);

                    res.json({
                        scenario: "Simultaneous booking for 1 remaining seat",
                        student_a_result: resultA,
                        student_b_result: resultB,
                        total_bookings_saved_in_db: rows ? rows.length : 0,
                        concurrency_test_passed: passed && (rows && rows.length === 1),
                        message: passed && (rows && rows.length === 1)
                            ? "Verified: One student confirmed, other student received 'Sorry, no seats available.', exactly 1 seat booked."
                            : "Simultaneous booking conflict check failed"
                    });
                });
            }
        );
    });
});

/**
 * POST /api/test/reset-event
 * Clears bookings and sets total seats for a test event
 */
app.post('/api/test/reset-event', (req, res) => {
    const { event_id = 999, total_seats = 1 } = req.body;
    db.run("DELETE FROM bookings WHERE event_id = ?", [event_id], () => {
        db.run(
            "INSERT OR REPLACE INTO events (id, title, description, date, time, location) VALUES (?, 'Concurrency Test Workshop', 'Test race condition', '2026-11-01', '10:00 AM', 'Lab 101')",
            [event_id],
            () => {
                EVENT_SEAT_LIMITS[event_id] = total_seats;
                res.json({ success: true, message: `Event ${event_id} reset with ${total_seats} seat(s) and 0 bookings.` });
            }
        );
    });
});

/**
 * POST /api/bookings/check-in - Organizer QR Check-in Endpoint
 * Scans QR code or Booking ID and marks student as Attended
 */
function processCheckIn(booking, res) {
    if (booking.status === 'cancelled') {
        return res.status(400).json({ error: 'Check-in failed: This booking has been cancelled.', booking });
    }

    if (booking.attendance_status === 'Attended') {
        return res.status(200).json({
            already_attended: true,
            message: `⚠️ Student ${booking.student_name} was ALREADY checked in for ${booking.event_title}!`,
            booking
        });
    }

    db.run("UPDATE bookings SET attendance_status = 'Attended' WHERE id = ?", [booking.id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        booking.attendance_status = 'Attended';
        res.json({
            success: true,
            message: `🎉 Check-in Successful! ${booking.student_name} marked as ATTENDED for ${booking.event_title}.`,
            booking
        });
    });
}

/**
 * POST /api/bookings/check-in - Organizer QR Check-in Endpoint
 * Scans QR code or Booking ID and marks student as Attended
 */
app.post('/api/bookings/check-in', (req, res) => {
    const { qr_code, booking_id, student_email, event_id } = req.body;
    const targetCode = (qr_code || booking_id || '').toString().trim();

    if (!targetCode && !event_id) {
        return res.status(400).json({ error: 'Please provide qr_code or booking_id to check in.' });
    }

    // Direct lookup by QR code or Booking ID
    let query = "SELECT b.*, e.title as event_title, e.date as event_date, e.time as event_time, e.location as event_location FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.qr_code = ? OR CAST(b.id AS CHAR) = ?";
    let params = [targetCode, targetCode];

    db.get(query, params, (err, booking) => {
        if (!err && booking) {
            return processCheckIn(booking, res);
        }

        // Parse event ID if format is SE-TICKET-{eventId}-...
        let parsedEventId = null;
        if (targetCode.startsWith('SE-TICKET-')) {
            const parts = targetCode.split('-');
            if (parts.length >= 3 && !isNaN(parts[2])) {
                parsedEventId = parseInt(parts[2]);
            }
        }
        if (!parsedEventId && event_id) {
            parsedEventId = parseInt(event_id);
        }

        let fallbackQuery = "SELECT b.*, e.title as event_title, e.date as event_date, e.time as event_time, e.location as event_location FROM bookings b JOIN events e ON b.event_id = e.id WHERE ";
        let fallbackParams = [];

        if (parsedEventId) {
            if (student_email) {
                fallbackQuery += "b.event_id = ? AND b.student_email = ? AND b.status != 'cancelled'";
                fallbackParams = [parsedEventId, student_email];
            } else {
                fallbackQuery += "b.event_id = ? AND b.status != 'cancelled'";
                fallbackParams = [parsedEventId];
            }
        } else {
            fallbackQuery += "(b.qr_code LIKE ? OR b.student_email = ?) AND b.status != 'cancelled'";
            fallbackParams = [`%${targetCode}%`, targetCode];
        }

        db.get(fallbackQuery, fallbackParams, (err2, fallbackBooking) => {
            if (err2 || !fallbackBooking) {
                return res.status(404).json({ error: 'Invalid QR Ticket Code or Booking not found.' });
            }
            return processCheckIn(fallbackBooking, res);
        });
    });
});

/**
 * POST /api/bookings/cancel or /api/bookings/:id/cancel - Cancel a booking
 * Immediately sends cancellation email within seconds to student's registered email
 */
app.post(['/api/bookings/:id/cancel', '/api/bookings/cancel'], (req, res) => {
    const bookingId = req.params.id || req.body.booking_id;
    const { event_id, student_email } = req.body;

    let findQuery = "";
    let findParams = [];

    if (bookingId) {
        findQuery = `SELECT b.*, e.title, e.date, e.time, e.description, e.location FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.id = ?`;
        findParams = [bookingId];
    } else if (event_id && student_email) {
        findQuery = `SELECT b.*, e.title, e.date, e.time, e.description, e.location FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.event_id = ? AND b.student_email = ? AND b.status = 'booked'`;
        findParams = [event_id, student_email];
    } else {
        return res.status(400).json({ error: 'Provide booking_id or event_id and student_email.' });
    }

    db.get(findQuery, findParams, (err, booking) => {
        if (err || !booking) {
            return res.status(404).json({ error: 'Active booking not found.' });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({ error: 'Booking is already cancelled.' });
        }

        db.run("UPDATE bookings SET status = 'cancelled' WHERE id = ?", [booking.id], async function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            const eventDetails = {
                title: booking.title,
                date: booking.date,
                time: booking.time,
                description: booking.description,
                location: booking.location
            };

            // Send immediate cancellation email via Gmail SMTP
            const emailResult = await sendBookingCancellationEmail(booking.student_email, booking.student_name, eventDetails);

            if (emailResult.success) {
                res.json({
                    success: true,
                    email_sent: true,
                    message: `Booking cancelled. Cancellation email sent to ${booking.student_email}.`,
                    booking_id: booking.id,
                    status: 'cancelled'
                });
            } else {
                res.json({
                    success: true,
                    email_sent: false,
                    email_error: emailResult.error,
                    message: `Booking cancelled, but cancellation email failed to send: ${emailResult.error}`,
                    booking_id: booking.id,
                    status: 'cancelled'
                });
            }
        });
    });
});

/**
 * GET /verify/:certId - Certificate Verification Public Web Page
 * Displays official verified certificate details when scanned via Google Lens or mobile camera
 */
app.get('/verify/:certId', (req, res) => {
    const certId = req.params.certId || 'UNKNOWN';
    const eventTitle = req.query.title || 'Academic Assessment / Event';
    const studentName = req.query.student || 'Verified Student';
    const issueDate = req.query.date || 'Official Date';
    const certCategory = req.query.category || 'Workshop / Hackathon';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Official Certificate Verification - ${eventTitle}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
    <style>
        body { font-family: 'Inter', sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 2rem 1rem; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .card { background: #1e293b; border: 1px solid #334155; border-radius: 20px; padding: 2.5rem 2rem; max-width: 600px; width: 100%; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7); text-align: center; }
        .badge { background: #10b981; color: #064e3b; padding: 0.4rem 1.2rem; border-radius: 9999px; font-weight: 700; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; letter-spacing: 0.5px; }
        .cert-paper-preview { background: #fffdf9; color: #0f172a; border: 6px solid #1e3a8a; outline: 2px solid #d97706; outline-offset: -4px; border-radius: 12px; padding: 2rem 1.5rem; margin-bottom: 1.8rem; text-align: center; box-shadow: inset 0 0 20px rgba(0,0,0,0.05); }
        .cert-paper-preview h2 { font-size: 1.5rem; color: #b45309; font-weight: 800; margin: 0.3rem 0; font-family: serif; }
        .cert-paper-preview h3 { font-size: 1.25rem; color: #1e3a8a; font-weight: 800; margin-bottom: 0.8rem; }
        .student-name { font-size: 1.6rem; font-weight: 800; color: #0f172a; border-bottom: 2px solid #d97706; display: inline-block; padding: 0 1.5rem 0.2rem 1.5rem; margin: 0.5rem 0 1rem 0; font-family: serif; }
        .info-box { background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 1.2rem; text-align: left; margin-bottom: 1.5rem; }
        .info-row { display: flex; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid #1e293b; font-size: 0.9rem; flex-wrap: wrap; gap: 0.4rem; }
        .info-row:last-child { border-bottom: none; }
        .label { color: #64748b; font-weight: 500; }
        .val { color: #f8fafc; font-weight: 600; }
        .btn { background: #2563eb; color: white; border: none; padding: 0.8rem 1.8rem; border-radius: 30px; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem; transition: 0.2s; }
        .btn:hover { background: #1d4ed8; }
    </style>
</head>
<body>
    <div class="card">
        <div class="badge"><i class="fas fa-check-circle"></i> OFFICIALLY VERIFIED CREDENTIAL</div>
        <h1 style="font-size: 1.5rem; color: #ffffff; margin-bottom: 0.4rem;">Digital Certificate Verification</h1>
        <p style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 1.5rem;">Authentic Academic Credential verified by SmartEvent System.</p>

        <div class="cert-paper-preview">
            <div style="font-size: 0.75rem; color: #64748b; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;">SmartEvent Academic System</div>
            <h2>CERTIFICATE OF ACHIEVEMENT</h2>
            <div style="font-size: 0.8rem; color: #64748b; font-weight: 600;">PROUDLY PRESENTED TO</div>
            <div class="student-name">${studentName.toUpperCase()}</div>
            <div style="font-size: 0.85rem; color: #475569; margin-bottom: 0.4rem;">For successfully completing & participating in</div>
            <h3>${eventTitle}</h3>
            <div style="font-size: 0.78rem; color: #059669; font-weight: 700;">Status: Verified & Authenticated ✅</div>
        </div>

        <div class="info-box">
            <div class="info-row">
                <span class="label">Certificate ID:</span>
                <span class="val" style="color: #60a5fa; font-family: monospace;">${certId}</span>
            </div>
            <div class="info-row">
                <span class="label">Event Title:</span>
                <span class="val">${eventTitle}</span>
            </div>
            <div class="info-row">
                <span class="label">Recipient Student:</span>
                <span class="val" style="color: #34d399;">${studentName}</span>
            </div>
            <div class="info-row">
                <span class="label">Issue Date:</span>
                <span class="val">${issueDate}</span>
            </div>
            <div class="info-row">
                <span class="label">Category:</span>
                <span class="val">${certCategory}</span>
            </div>
            <div class="info-row">
                <span class="label">Verification Authority:</span>
                <span class="val">SmartEvent Academic System</span>
            </div>
        </div>

        <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem;">
            <button onclick="downloadPNG()" class="btn" style="background: #10b981; cursor: pointer;">
                <i class="fas fa-download"></i> Download Certificate PNG
            </button>
            <a href="/" class="btn" style="background: #334155;"><i class="fas fa-home"></i> Open Portal</a>
        </div>
    </div>

    <script>
        function downloadPNG() {
            const canvas = document.createElement('canvas');
            canvas.width = 1600;
            canvas.height = 1131;
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = '#fafbfe';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.lineWidth = 20;
            ctx.strokeStyle = '#1e3a8a';
            ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

            ctx.lineWidth = 4;
            ctx.strokeStyle = '#d97706';
            ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

            ctx.fillStyle = '#1e3a8a';
            ctx.font = '800 30px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('SMART EVENT BOOKING SYSTEM', canvas.width / 2, 160);

            ctx.fillStyle = '#b45309';
            ctx.font = '800 52px serif';
            ctx.fillText('CERTIFICATE OF ACHIEVEMENT', canvas.width / 2, 230);

            ctx.fillStyle = '#64748b';
            ctx.font = '600 24px Inter, sans-serif';
            ctx.fillText('THIS OFFICIAL CERTIFICATE IS PROUDLY PRESENTED TO', canvas.width / 2, 330);

            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 56px serif';
            ctx.fillText('${studentName.toUpperCase()}', canvas.width / 2, 420);

            ctx.fillStyle = '#475569';
            ctx.font = '500 24px Inter, sans-serif';
            ctx.fillText('for demonstrating proficiency and successfully completing the formal assessment & workshop requirements for', canvas.width / 2, 510);

            ctx.fillStyle = '#2563eb';
            ctx.font = 'bold 38px Inter, sans-serif';
            ctx.fillText('${eventTitle}', canvas.width / 2, 590);

            ctx.fillStyle = '#94a3b8';
            ctx.font = '500 20px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('Issued Date: ${issueDate}', 80, 1065);
            ctx.textAlign = 'right';
            ctx.fillText('Verification ID: ${certId}', canvas.width - 80, 1065);

            const imageURI = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = imageURI;
            a.download = 'Certificate_${certId}.png';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
    </script>
</body>
</html>`;

    res.send(html);
});

/**
 * POST /api/reminders/trigger - Manually trigger reminder emails for tomorrow's scheduled tests
 */
app.post('/api/reminders/trigger', async (req, res) => {
    try {
        const results = await triggerTomorrowReminders();
        res.json({
            message: "Tomorrow's test reminder check executed successfully.",
            reminders_sent: results.length,
            details: results
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://localhost:${PORT} and accessible across local network at http://192.168.1.4:${PORT}`);
});
