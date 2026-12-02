const cron = require('node-cron');
const db = require('./db');
const { sendTestReminderEmail } = require('./emailService');
require('dotenv').config();

/**
 * Checks database for tests scheduled for tomorrow and sends email reminders to registered students
 */
async function triggerTomorrowReminders() {
    console.log('[Scheduler] Checking for tests scheduled for tomorrow...');

    // Calculate tomorrow's date YYYY-MM-DD
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    console.log(`[Scheduler] Searching for active bookings for date: ${tomorrowStr}`);

    const query = `
        SELECT 
            b.id as booking_id,
            b.student_name,
            b.student_email,
            e.id as event_id,
            e.title,
            e.description,
            e.date,
            e.time,
            e.location
        FROM bookings b
        JOIN events e ON b.event_id = e.id
        WHERE b.status = 'booked' AND e.date = ?
    `;

    return new Promise((resolve, reject) => {
        db.all(query, [tomorrowStr], async (err, rows) => {
            if (err) {
                console.error('[Scheduler] Database error checking tomorrow reminders:', err);
                return reject(err);
            }

            console.log(`[Scheduler] Found ${rows ? rows.length : 0} bookings scheduled for tomorrow (${tomorrowStr}).`);

            const results = [];
            if (rows && rows.length > 0) {
                for (const row of rows) {
                    const eventDetails = {
                        title: row.title,
                        description: row.description,
                        date: row.date,
                        time: row.time,
                        location: row.location
                    };
                    const res = await sendTestReminderEmail(row.student_email, row.student_name, eventDetails);
                    results.push({ studentEmail: row.student_email, eventTitle: row.title, result: res });
                }
            }
            resolve(results);
        });
    });
}

// Setup background cron job
function initScheduler() {
    const schedule = process.env.REMINDER_CRON_SCHEDULE || '0 8 * * *';
    console.log(`[Scheduler] Initializing reminder cron job with schedule: "${schedule}"`);

    cron.schedule(schedule, async () => {
        console.log('[Scheduler] Running daily scheduled job for test reminders...');
        try {
            await triggerTomorrowReminders();
        } catch (error) {
            console.error('[Scheduler] Error executing scheduled test reminders:', error);
        }
    });
}

module.exports = {
    initScheduler,
    triggerTomorrowReminders
};
