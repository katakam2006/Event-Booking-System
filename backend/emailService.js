const nodemailer = require('nodemailer');
require('dotenv').config();

let transporter;

/**
 * Get configured Gmail Nodemailer Transporter
 */
function getTransporter() {
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (emailUser && emailPass && emailUser !== 'your_email@gmail.com' && emailPass !== 'your_app_password') {
        const cleanUser = emailUser.trim();
        const cleanPass = emailPass.trim().replace(/\s+/g, '');
        return nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: cleanUser,
                pass: cleanPass
            },
            tls: {
                rejectUnauthorized: false
            }
        });
    } else {
        return nodemailer.createTransport({
            jsonTransport: true
        });
    }
}


/**
 * 1. Immediate Email Notification on Booking (sent via Gmail)
 */
async function sendBookingConfirmationEmail(studentEmail, studentName, eventDetails) {
    try {
        const mailer = getTransporter();
        const fromAddress = process.env.EMAIL_FROM || `"${process.env.EMAIL_USER}" <${process.env.EMAIL_USER}>`;

        const mailOptions = {
            from: fromAddress,
            to: studentEmail,
            subject: `🎉 Booking Confirmed: ${eventDetails.title}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px;">
                    <h2 style="color: #2e7d32;">Booking Confirmation</h2>
                    <p>Dear <strong>${studentName || 'Student'}</strong>,</p>
                    <p>Your event booking has been successfully confirmed!</p>
                    <div style="background-color: #f4f6f8; padding: 15px; border-radius: 6px; margin: 15px 0;">
                        <p style="margin: 5px 0;"><strong>Event / Test:</strong> ${eventDetails.title}</p>
                        <p style="margin: 5px 0;"><strong>Description:</strong> ${eventDetails.description || 'N/A'}</p>
                        <p style="margin: 5px 0;"><strong>Date:</strong> ${eventDetails.date}</p>
                        <p style="margin: 5px 0;"><strong>Time:</strong> ${eventDetails.time}</p>
                        <p style="margin: 5px 0;"><strong>Location:</strong> ${eventDetails.location || eventDetails.venue || 'Main Center'}</p>
                    </div>
                    <p>If you need to make changes or cancel your booking, please do so via the portal.</p>
                    <p style="color: #666; font-size: 12px; margin-top: 20px;">This is an automated confirmation email sent instantly upon booking.</p>
                </div>
            `
        };

        const info = await mailer.sendMail(mailOptions);
        console.log(`[EmailService] ✅ Real Gmail Confirmation sent to ${studentEmail}. MessageId: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error(`[EmailService] ❌ Failed to send booking confirmation to ${studentEmail}:`, error.message);
        return { success: false, error: error.message };
    }
}

/**
 * 2. Immediate Email Notification on Cancellation (sent via Gmail)
 */
async function sendBookingCancellationEmail(studentEmail, studentName, eventDetails) {
    try {
        const mailer = getTransporter();
        const fromAddress = process.env.EMAIL_FROM || `"${process.env.EMAIL_USER}" <${process.env.EMAIL_USER}>`;

        const mailOptions = {
            from: fromAddress,
            to: studentEmail,
            subject: `❌ Booking Cancelled: ${eventDetails.title}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px;">
                    <h2 style="color: #c62828;">Booking Cancellation Notice</h2>
                    <p>Dear <strong>${studentName || 'Student'}</strong>,</p>
                    <p>This is to confirm that your booking for the following event has been <strong>cancelled</strong>.</p>
                    <div style="background-color: #fff8f8; border-left: 4px solid #c62828; padding: 15px; margin: 15px 0;">
                        <p style="margin: 5px 0;"><strong>Event / Test:</strong> ${eventDetails.title}</p>
                        <p style="margin: 5px 0;"><strong>Scheduled Date:</strong> ${eventDetails.date}</p>
                        <p style="margin: 5px 0;"><strong>Scheduled Time:</strong> ${eventDetails.time}</p>
                    </div>
                    <p>If this was done by mistake, you may log in and book the event again.</p>
                    <p style="color: #666; font-size: 12px; margin-top: 20px;">This is an automated cancellation confirmation email sent instantly.</p>
                </div>
            `
        };

        const info = await mailer.sendMail(mailOptions);
        console.log(`[EmailService] ✅ Real Gmail Cancellation sent to ${studentEmail}. MessageId: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error(`[EmailService] ❌ Failed to send cancellation email to ${studentEmail}:`, error.message);
        return { success: false, error: error.message };
    }
}

/**
 * 3. Scheduled Reminder Email for Tomorrow's Scheduled Test (sent via Gmail)
 */
async function sendTestReminderEmail(studentEmail, studentName, eventDetails) {
    try {
        const mailer = getTransporter();
        const fromAddress = process.env.EMAIL_FROM || `"${process.env.EMAIL_USER}" <${process.env.EMAIL_USER}>`;

        const mailOptions = {
            from: fromAddress,
            to: studentEmail,
            subject: `⏰ Reminder: Tomorrow your test/event "${eventDetails.title}" is scheduled!`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #1976d2; border-radius: 8px;">
                    <h2 style="color: #1565c0;">Upcoming Test Reminder</h2>
                    <p>Dear <strong>${studentName || 'Student'}</strong>,</p>
                    <p>This is a friendly reminder that <strong>tomorrow your test is scheduled</strong>!</p>
                    <div style="background-color: #e3f2fd; padding: 15px; border-radius: 6px; margin: 15px 0;">
                        <p style="margin: 5px 0;"><strong>Test Title:</strong> ${eventDetails.title}</p>
                        <p style="margin: 5px 0;"><strong>Description:</strong> ${eventDetails.description || 'N/A'}</p>
                        <p style="margin: 5px 0;"><strong>Date:</strong> Tomorrow (${eventDetails.date})</p>
                        <p style="margin: 5px 0;"><strong>Time:</strong> ${eventDetails.time}</p>
                        <p style="margin: 5px 0;"><strong>Location:</strong> ${eventDetails.location || eventDetails.venue || 'Main Hall'}</p>
                    </div>
                    <p>Please ensure you arrive 15 minutes before the scheduled time.</p>
                    <p style="color: #666; font-size: 12px; margin-top: 20px;">Automated daily test reminder service.</p>
                </div>
            `
        };

        const info = await mailer.sendMail(mailOptions);
        console.log(`[EmailService] ✅ Real Gmail Test Reminder sent to ${studentEmail}. MessageId: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error(`[EmailService] ❌ Failed to send test reminder to ${studentEmail}:`, error.message);
        return { success: false, error: error.message };
    }
}

async function sendLoginSuccessEmail(studentEmail, studentName) {
    try {
        const mailer = getTransporter();
        const emailUser = process.env.EMAIL_USER;
        const isRealConfig = emailUser && emailUser !== 'your_email@gmail.com' && process.env.EMAIL_PASS && process.env.EMAIL_PASS !== 'your_app_password';
        
        const fromAddress = isRealConfig 
            ? `"Smart Event Booking System" <${emailUser}>`
            : process.env.EMAIL_FROM || `"Smart Event Booking System" <no-reply@smartevent.com>`;

        const now = new Date().toLocaleString();

        const mailOptions = {
            from: fromAddress,
            to: studentEmail,
            subject: `Login Success - Dear Candidate, You have successfully logged in into Smart Event Booking System`,
            html: `
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 25px; color: #1e293b; max-width: 540px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; margin: 0 auto; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                    <div style="text-align: center; padding-bottom: 15px; border-bottom: 2px solid #16a34a; margin-bottom: 20px;">
                        <h1 style="color: #16a34a; margin: 0; font-size: 22px; font-weight: 800;">Smart Event Booking System</h1>
                        <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Login Authentication Notification</p>
                    </div>
                    <p style="font-size: 15px; margin-bottom: 10px;">Dear <strong>${studentName || 'Student'}</strong>,</p>
                    <p style="font-size: 14px; line-height: 1.6; color: #475569;">
                        Your account was used successfully to carry out the authentication process and log in to <strong>Smart Event Booking System</strong>.
                    </p>
                    <div style="background-color: #f0fdf4; border-left: 4px solid #16a34a; padding: 15px; border-radius: 6px; margin: 20px 0;">
                        <p style="margin: 4px 0; font-size: 14px; color: #166534;"><strong>Status:</strong> Successfully Logged In ✅</p>
                        <p style="margin: 4px 0; font-size: 13px; color: #365314;"><strong>Account:</strong> ${studentEmail}</p>
                        <p style="margin: 4px 0; font-size: 13px; color: #365314;"><strong>Login Time:</strong> ${now}</p>
                    </div>
                    <p style="font-size: 13px; color: #64748b; line-height: 1.5;">If this login was done by you, no further action is required. If you did not log in, please change your password immediately.</p>
                    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 25px 0 15px 0;" />
                    <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">Smart Event Booking System &bull; Automated Security Notification</p>
                </div>
            `
        };

        const info = await mailer.sendMail(mailOptions);
        if (isRealConfig) {
            console.log(`[EmailService] ✅ Real Login Success email sent to ${studentEmail}. MessageId: ${info.messageId}`);
        } else {
            console.log(`[EmailService] ⚠️ Simulated Login Success email for ${studentEmail}. Add real EMAIL_USER & EMAIL_PASS to backend/.env for inbox delivery.`);
        }
        return { success: true, isRealGmail: Boolean(isRealConfig), messageId: info.messageId };
    } catch (error) {
        console.error(`[EmailService] ❌ Failed to send login notification to ${studentEmail}:`, error.message);
        return { success: false, isRealGmail: false, error: error.message };
    }
}

module.exports = {
    sendBookingConfirmationEmail,
    sendBookingCancellationEmail,
    sendTestReminderEmail,
    sendLoginSuccessEmail
};


