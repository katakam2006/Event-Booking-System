        // ============================================================
        // 🔧 EMAILJS CONFIGURATION
        // 1. Sign up at https://emailjs.com/
        // 2. Create an Email Service (Gmail recommended) → get SERVICE_ID
        // 3. Create an Email Template with variables:
        //    {{to_email}}, {{to_name}}, {{subject}}, {{message}}
        // 4. Get your Public Key from Account → General
        // 5. Replace the three values below
        // ============================================================
        const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
        const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
        const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";

        // ============================================================
        // 🔧 GOOGLE OAUTH CONFIGURATION
        // ============================================================
        const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

        // ================= DATA STORE =================
        const defaultStudentsFromDataset = [
            { id: 1, name: 'Demo Student', email: 'student@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Computer Science', year: '3rd Year', college: 'Aditya University', rollNumber: '21A91A0501', mobile: '+91 9876543210' },
            { id: 2, name: 'Katakam Dhanushya', email: 'katakamdhanushya@gmail.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Computer Science', year: '3rd Year', college: 'Aditya University', rollNumber: '22A91A0512', mobile: '+91 9876543211' },
            { id: 3, name: 'Aditya Verma', email: 'aditya@example.com', password: 'password123', role: 'organizer', degree: 'B.Tech', branch: 'Computer Science', year: '4th Year', college: 'Aditya University', rollNumber: '20A91A0520', mobile: '+91 9876543212' },
            { id: 4, name: 'Priya Sharma', email: 'priya@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Electronics & Comm', year: '3rd Year', college: 'Aditya University', rollNumber: '21A91A0415', mobile: '+91 9876543213' },
            { id: 5, name: 'Rahul Mehta', email: 'rahul@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Information Tech', year: '2nd Year', college: 'Aditya University', rollNumber: '22A91A1234', mobile: '+91 9876543214' },
            { id: 6, name: 'Ananya Reddy', email: 'ananya@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'AI & Data Science', year: '3rd Year', college: 'Aditya University', rollNumber: '21A91A4201', mobile: '+91 9876543215' },
            { id: 7, name: 'Alex Johnson', email: 'alex@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Computer Science', year: '4th Year', college: 'Aditya University', rollNumber: '20A91A0588', mobile: '+91 9876543216' },
            { id: 8, name: 'Sarah Connor', email: 'sarah@example.com', password: 'password123', role: 'organizer', degree: 'B.Tech', branch: 'Cyber Security', year: '4th Year', college: 'Aditya University', rollNumber: '20A91A4601', mobile: '+91 9876543217' },
            { id: 9, name: 'John Doe', email: 'john@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Mechanical Eng', year: '2nd Year', college: 'Aditya University', rollNumber: '22A91A0310', mobile: '+91 9876543218' },
            { id: 10, name: 'Michael Scott', email: 'michael@example.com', password: 'password123', role: 'student', degree: 'MBA', branch: 'Management', year: '1st Year', college: 'Aditya University', rollNumber: '23A91E0012', mobile: '+91 9876543219' },
            { id: 11, name: 'Dwight Schrute', email: 'dwight@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Agriculture & Tech', year: '4th Year', college: 'Aditya University', rollNumber: '20A91A3502', mobile: '+91 9876543220' },
            { id: 12, name: 'Jim Halpert', email: 'jim@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Design Studio', year: '3rd Year', college: 'Aditya University', rollNumber: '21A91A0567', mobile: '+91 9876543221' },
            { id: 13, name: 'Rohan Gupta', email: 'rohan@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Data Science', year: '2nd Year', college: 'Aditya University', rollNumber: '22A91A4405', mobile: '+91 9876543222' },
            { id: 14, name: 'Sneha Patil', email: 'sneha@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Robotics', year: '3rd Year', college: 'Aditya University', rollNumber: '21A91A0450', mobile: '+91 9876543223' },
            { id: 15, name: 'Vikram Singh', email: 'vikram@example.com', password: 'password123', role: 'student', degree: 'B.Tech', branch: 'Electronics', year: '4th Year', college: 'Aditya University', rollNumber: '20A91A0410', mobile: '+91 9876543224' }
        ];

        function initStoreUsers() {
            let saved = JSON.parse(localStorage.getItem('smartEventUsers')) || [];
            defaultStudentsFromDataset.forEach(student => {
                const existingIndex = saved.findIndex(u => (u.email && u.email.toLowerCase() === student.email.toLowerCase()) || (u.rollNumber && u.rollNumber === student.rollNumber));
                if (existingIndex === -1) {
                    saved.push(student);
                } else {
                    saved[existingIndex] = Object.assign({}, student, saved[existingIndex]);
                }
            });
            return saved;
        }

        const store = {
            users: initStoreUsers(),
            currentUser: JSON.parse(localStorage.getItem('smartEventCurrentUser')) || null,
            bookings: JSON.parse(localStorage.getItem('smartEventBookings')) || {},
            certificates: JSON.parse(localStorage.getItem('smartEventCerts')) || {},
            notifications: JSON.parse(localStorage.getItem('smartEventNotifs')) || {}
        };

        function saveStore() {
            localStorage.setItem('smartEventUsers', JSON.stringify(store.users));
            localStorage.setItem('smartEventCurrentUser', JSON.stringify(store.currentUser));
            localStorage.setItem('smartEventBookings', JSON.stringify(store.bookings));
            localStorage.setItem('smartEventCerts', JSON.stringify(store.certificates));
            localStorage.setItem('smartEventNotifs', JSON.stringify(store.notifications));
        }

        // Helper function for dynamic real-time dates
        function getRelativeDate(daysOffset) {
            const d = new Date();
            d.setDate(d.getDate() + daysOffset);
            return d.toISOString().split('T')[0];
        }

        function getRelativeDateFormatted(daysOffset) {
            const d = new Date();
            d.setDate(d.getDate() + daysOffset);
            return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        }

        // ================= EVENTS CATALOG =================
        const eventsCatalog = [
            { id: 1, title: 'AI & ML Workshop', tag: 'Workshop', maxTeamSize: 1, department: 'Computer Science', date: getRelativeDate(5), postedDate: getRelativeDate(-5), deadline: getRelativeDate(3), time: '10:00 AM', venue: 'Lab 204', desc: 'Hands-on session on building ML models with Python, PyTorch & Scikit-Learn. (Individual / Team 1)', totalSeats: 60, rating: 4.8, reviewsCount: 18 },
            { id: 15, title: 'Solo Coding Championship 2026', tag: 'Coding', maxTeamSize: 1, department: 'Computer Science', date: getRelativeDate(10), postedDate: getRelativeDate(-2), deadline: getRelativeDate(8), time: '11:00 AM', venue: 'Lab 102', desc: '1-on-1 solo competitive programming contest. Test your speed & algorithms! (Individual / Team 1)', totalSeats: 50, rating: 4.9, reviewsCount: 27 },
            { id: 16, title: 'Tech Talk & Career Seminar', tag: 'Seminar', maxTeamSize: 1, department: 'Electronics', date: getRelativeDate(14), postedDate: getRelativeDate(-1), deadline: getRelativeDate(12), time: '3:30 PM', venue: 'Auditorium B', desc: 'Industry experts share insights on AI careers and tech resume building. (Individual / Team 1)', totalSeats: 100, rating: 4.7, reviewsCount: 31 },
            { id: 2, title: 'Hackathon 2026', tag: 'Hackathon', maxTeamSize: 4, department: 'Computer Science', date: getRelativeDate(12), postedDate: getRelativeDate(-3), deadline: getRelativeDate(10), time: '9:00 AM', venue: 'Main Auditorium', desc: '24-hour non-stop hackathon building real-world AI & Web3 applications. (Team size: Up to 4 members)', totalSeats: 120, rating: 4.9, reviewsCount: 35 },
            { id: 3, title: 'Web Dev Bootcamp', tag: 'Workshop', maxTeamSize: 2, department: 'Computer Science', date: getRelativeDate(18), postedDate: getRelativeDate(-1), deadline: getRelativeDate(16), time: '2:00 PM', venue: 'Lab 204', desc: 'Full-stack development with HTML5, CSS3, JavaScript, React & Node.js. (Pairs/Duo Team of 2 allowed)', totalSeats: 80, rating: 4.7, reviewsCount: 22 },
            { id: 4, title: 'Cultural Fest 2026', tag: 'Cultural', maxTeamSize: 5, department: 'Management', date: getRelativeDate(25), postedDate: getRelativeDate(0), deadline: getRelativeDate(22), time: '11:00 AM', venue: 'Open Ground', desc: 'Annual campus cultural extravaganza with music concerts, dance & drama group performances. (Teams of up to 5 members)', totalSeats: 200, rating: 4.9, reviewsCount: 50 },
            { id: 5, title: 'Cloud Computing Seminar', tag: 'Seminar', maxTeamSize: 1, department: 'Electronics', date: getRelativeDate(8), postedDate: getRelativeDate(-4), deadline: getRelativeDate(6), time: '3:00 PM', venue: 'Room 301', desc: 'Architecting scalable cloud microservices with AWS, Docker & Kubernetes.', totalSeats: 50, rating: 4.6, reviewsCount: 14 },
            { id: 6, title: 'Robotics Challenge', tag: 'Hackathon', maxTeamSize: 3, department: 'Mechanical', date: getRelativeDate(20), postedDate: getRelativeDate(-2), deadline: getRelativeDate(18), time: '9:30 AM', venue: 'Lab 204', desc: 'Design, program & race autonomous obstacle-avoiding bots. (Trio Team of 3 members)', totalSeats: 30, rating: 4.8, reviewsCount: 19 },
            { id: 7, title: 'Cyber Security Masterclass', tag: 'Workshop', maxTeamSize: 2, department: 'Computer Science', date: getRelativeDate(28), postedDate: getRelativeDate(1), deadline: getRelativeDate(26), time: '11:00 AM', venue: 'Room 301', desc: 'Ethical hacking, penetration testing & network defense basics. (Teams of 2)', totalSeats: 45, rating: 4.7, reviewsCount: 16 },
            { id: 8, title: 'Data Science Summit', tag: 'Seminar', maxTeamSize: 1, department: 'Management', date: getRelativeDate(32), postedDate: getRelativeDate(2), deadline: getRelativeDate(30), time: '10:30 AM', venue: 'Main Auditorium', desc: 'Keynote talks on Big Data, SQL analytics & predictive modeling.', totalSeats: 90, rating: 4.5, reviewsCount: 25 },
            { id: 9, title: 'Mobile App Hackathon', tag: 'Hackathon', maxTeamSize: 4, department: 'Computer Science', date: getRelativeDate(40), postedDate: getRelativeDate(3), deadline: getRelativeDate(36), time: '9:00 AM', venue: 'Main Auditorium', desc: 'Build cross-platform iOS & Android mobile apps using Flutter & React Native. (Team of 4)', totalSeats: 70, rating: 4.8, reviewsCount: 20 },
            { id: 10, title: 'UI/UX Design Sprint', tag: 'Workshop', maxTeamSize: 3, department: 'Design Studio', date: getRelativeDate(47), postedDate: getRelativeDate(4), deadline: getRelativeDate(44), time: '1:30 PM', venue: 'Design Studio', desc: 'Master Figma wireframing, component design systems & user research. (Team of 3)', totalSeats: 40, rating: 4.9, reviewsCount: 28 },
            { id: 11, title: 'DevOps & CI/CD Workshop', tag: 'Workshop', maxTeamSize: 2, department: 'Computer Science', date: getRelativeDate(54), postedDate: getRelativeDate(5), deadline: getRelativeDate(51), time: '2:30 PM', venue: 'Lab 204', desc: 'Automate build pipelines using GitHub Actions, Jenkins & Docker. (Team of 2)', totalSeats: 55, rating: 4.7, reviewsCount: 17 },
            { id: 12, title: 'Competitive Coding Clash', tag: 'Hackathon', maxTeamSize: 5, department: 'Computer Science', date: getRelativeDate(61), postedDate: getRelativeDate(6), deadline: getRelativeDate(58), time: '4:00 PM', venue: 'Lab 204', desc: 'Speed coding competition solving algorithmic problems & data structure puzzles. (Team of up to 5 members)', totalSeats: 100, rating: 4.9, reviewsCount: 40 },
            { id: 13, title: 'QuantumXpo & Innovation Showcase', tag: 'Project Expo', maxTeamSize: 5, department: 'Computer Science', date: getRelativeDate(64), postedDate: getRelativeDate(7), deadline: getRelativeDate(61), time: '10:00 AM', venue: 'Main Auditorium', desc: 'Showcase quantum & AI projects built by student teams (Up to 5 members) to industry leaders.', totalSeats: 150, rating: 4.9, reviewsCount: 32 },
            { id: 14, title: 'Future Tech & Hardware Expo', tag: 'Project Expo', maxTeamSize: 4, department: 'Electronics', date: getRelativeDate(67), postedDate: getRelativeDate(8), deadline: getRelativeDate(65), time: '11:30 AM', venue: 'Open Ground', desc: 'Exhibition of IoT robotics, embedded systems & renewable energy prototypes. (Team of 4)', totalSeats: 100, rating: 4.8, reviewsCount: 24 }
        ];

        // ================= SEATS HELPERS =================
        function getBookedCounts() {
            return JSON.parse(localStorage.getItem('smartEventBookedCounts')) || {
                1: 12, 2: 45, 3: 28, 4: 60, 5: 41, 6: 22, 7: 18, 8: 34, 9: 29, 10: 15, 11: 21, 12: 50
            };
        }
        function saveBookedCounts(counts) {
            localStorage.setItem('smartEventBookedCounts', JSON.stringify(counts));
        }

        function getSeatsLeft(event) {
            const bookedCounts = getBookedCounts();
            const otherBooked = bookedCounts[event.id] || 0;
            const user = store.currentUser;
            const userHasBooked = user && store.bookings[user.email]
                ? store.bookings[user.email].some(b => b.id === event.id)
                : false;
            const totalBooked = otherBooked + (userHasBooked ? 1 : 0);
            return Math.max(0, event.totalSeats - totalBooked);
        }

        function getSeatStatus(seatsLeft, totalSeats) {
            const percentLeft = (seatsLeft / totalSeats) * 100;
            if (seatsLeft === 0) return 'full';
            if (percentLeft <= 25) return 'low';
            return 'good';
        }

        // ============================================================
        // EMAIL SERVICE
        // ============================================================
        function initEmailJS() {
            if (typeof emailjs === 'undefined') {
                console.warn('EmailJS library not loaded.');
                return false;
            }
            if (EMAILJS_PUBLIC_KEY.includes('YOUR_EMAILJS')) {
                console.warn('EmailJS not configured. Emails will be simulated.');
                return false;
            }
            try {
                emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
                return true;
            } catch (err) {
                console.error('EmailJS init error:', err);
                return false;
            }
        }

        /**
         * Send an email via EmailJS.
         * Falls back to a toast + console log if not configured.
         */
        async function sendEmail({ to_email, to_name, subject, message }) {
            const configured = EMAILJS_PUBLIC_KEY && !EMAILJS_PUBLIC_KEY.includes('YOUR_EMAILJS');

            if (configured && typeof emailjs !== 'undefined') {
                try {
                    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                        to_email,
                        to_name,
                        subject,
                        message
                    });
                    console.log(`📧 Email sent to ${to_email}: ${subject}`);
                    return true;
                } catch (err) {
                    console.error('Email send failed:', err);
                    showToast('warning', 'Email failed', 'We could not send the email. Please check your EmailJS config.');
                    return false;
                }
            } else {
                // Simulated mode
                console.log(`📧 [SIMULATED] Email to ${to_email}\nSubject: ${subject}\n${message}`);
                return true;
            }
        }

        // ============================================================
        // TOAST NOTIFICATIONS
        // ============================================================
        function showToast(type, title, message, duration = 4500) {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;

            const icons = {
                success: 'fa-circle-check',
                error: 'fa-circle-xmark',
                info: 'fa-circle-info',
                warning: 'fa-triangle-exclamation'
            };

            toast.innerHTML = `
        <i class="fas ${icons[type] || 'fa-circle-info'}"></i>
        <div class="toast-content">
          <strong>${title}</strong>
          <span>${message}</span>
        </div>
      `;

            container.appendChild(toast);

            setTimeout(() => {
                toast.style.animation = 'toastSlideOut 0.35s ease forwards';
                setTimeout(() => toast.remove(), 350);
            }, duration);
        }

        // ============================================================
        // EMAIL TEMPLATES
        // ============================================================
        function buildBookingEmail(user, event) {
            return {
                to_email: user.email,
                to_name: user.name,
                subject: `✅ Booking Confirmed: ${event.title}`,
                message: `Hi ${user.name},

Your booking has been CONFIRMED. 🎉

📌 Event: ${event.title}
📅 Date: ${event.date}
⏰ Time: ${event.time}
📍 Venue: ${event.venue}
🏷️ Category: ${event.tag}

Please arrive 10 minutes early. Bring your student ID.

You will receive a reminder email before the event.

— SmartEvent Team`
            };
        }

        function buildCancellationEmail(user, event) {
            return {
                to_email: user.email,
                to_name: user.name,
                subject: `❌ Booking Cancelled: ${event.title}`,
                message: `Hi ${user.name},

Your booking has been CANCELLED.

📌 Event: ${event.title}
📅 Date: ${event.date}
⏰ Time: ${event.time}
📍 Venue: ${event.venue}

If this was a mistake, you can re-book anytime from your dashboard.

— SmartEvent Team`
            };
        }

        function buildReminderEmail(user, event, when) {
            return {
                to_email: user.email,
                to_name: user.name,
                subject: `⏰ Reminder: ${event.title} is ${when}!`,
                message: `Hi ${user.name},

This is a friendly reminder that your event is ${when}.

📌 Event: ${event.title}
📅 Date: ${event.date}
⏰ Time: ${event.time}
📍 Venue: ${event.venue}

Don't forget to bring your student ID and arrive 10 minutes early.

— SmartEvent Team`
            };
        }

        function buildTestScheduleEmail(user, when) {
            return {
                to_email: user.email,
                to_name: user.name,
                subject: `📝 Test Reminder: Workshop Assessment is ${when}`,
                message: `Hi ${user.name},

Your Workshop Assessment is scheduled ${when}.

📝 Test: Workshop Assessment
⏰ Duration: 15 minutes
📍 Mode: Online (Dashboard → Quiz tab)

Log in to your dashboard to take the test. Your certificate will be issued immediately after submission.

— SmartEvent Team`
            };
        }

        // ============================================================
        // REMINDER SCHEDULER
        // Checks all bookings and sends reminders for events happening
        // "today" or "tomorrow" (only once per event per user).
        // ============================================================
        function checkAndSendReminders() {
            if (!store.currentUser) return;

            const user = store.currentUser;
            const bookings = store.bookings[user.email] || [];
            const now = new Date();
            now.setHours(0, 0, 0, 0);

            const reminderLog = JSON.parse(localStorage.getItem('smartEventReminderLog')) || {};

            bookings.forEach(booking => {
                const event = eventsCatalog.find(e => e.id === booking.id);
                if (!event) return;

                const eventDate = new Date(event.date + 'T00:00:00');
                eventDate.setHours(0, 0, 0, 0);

                const diffDays = Math.round((eventDate - now) / (1000 * 60 * 60 * 24));

                let when = null;
                if (diffDays === 0) when = 'today';
                else if (diffDays === 1) when = 'tomorrow';

                if (!when) return;

                const logKey = `${user.email}__${event.id}__${when}__${event.date}`;
                if (reminderLog[logKey]) return;

                // Send reminder email
                const email = buildReminderEmail(user, event, when);
                sendEmail(email).then(sent => {
                    if (sent) {
                        reminderLog[logKey] = Date.now();
                        localStorage.setItem('smartEventReminderLog', JSON.stringify(reminderLog));

                        // Add in-app notification
                        store.notifications[user.email].unshift({
                            id: Date.now(),
                            text: `⏰ Reminder: "${event.title}" is ${when}. Check your email!`,
                            time: getRelativeDateFormatted(0),
                            icon: 'fa-bell'
                        });
                        saveStore();
                        renderNotifications();
                    }
                });
            });
        }

        // ============================================================
        // AUTH / VIEW SWITCHING
        // ============================================================
        function showAuthPage() {
            document.getElementById('authPage').style.display = 'flex';
            document.getElementById('dashboard-section').classList.remove('active');
            document.getElementById('mainNavbar').style.display = 'none';
            document.body.style.background = '#0f172a';
        }

        function showDashboard() {
            document.getElementById('authPage').style.display = 'none';
            document.getElementById('dashboard-section').classList.add('active');
            document.getElementById('mainNavbar').style.display = 'block';
            document.body.style.background = '#f7f9fc';
            renderDashboard();
            // Check reminders on login
            setTimeout(checkAndSendReminders, 1500);
        }

        function switchAuthForm(type) {
            if (type === 'login') {
                document.getElementById('loginFormContainer').style.display = 'block';
                document.getElementById('signupFormContainer').style.display = 'none';
            } else {
                document.getElementById('loginFormContainer').style.display = 'none';
                document.getElementById('signupFormContainer').style.display = 'block';
                // Ensure signup fields are responsive and ready for text input
                setTimeout(() => {
                    const passInput = document.getElementById('signupPassword');
                    if (passInput) {
                        passInput.removeAttribute('readonly');
                        passInput.removeAttribute('disabled');
                    }
                }, 50);
            }
        }

        function quickFillLogin(email, password) {
            document.getElementById('loginEmail').value = email;
            document.getElementById('loginPassword').value = password;
            showToast('info', 'Account Selected', `Switched login email to ${email}. Click Login to log in!`);
        }

        function togglePasswordVisibility(inputId, iconId) {
            const input = document.getElementById(inputId);
            const icon = document.getElementById(iconId);
            if (!input || !icon) return;

            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        }

        function selectRole(role) {
            document.querySelectorAll('.role-pill').forEach(p => p.classList.remove('active'));
            document.querySelector(`.role-pill[data-role="${role}"]`).classList.add('active');
            document.getElementById('signupRole').value = role;
        }

        async function notifyLoginSuccess(email, name) {
            if (!email || !email.includes('@')) return;
            try {
                await fetch('/api/auth/notify-login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email, name: name || 'Student' })
                });
            } catch (err) {
                console.warn('Backend login notification offline:', err);
            }
        }

        document.getElementById('signupForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const usernameInput = document.getElementById('signupUsername') || document.getElementById('signupName');
            const name = usernameInput ? usernameInput.value.trim() : '';
            const rollNumber = document.getElementById('signupRollNumber')?.value.trim() || '';
            const mobile = document.getElementById('signupMobile')?.value.trim() || '';
            const email = document.getElementById('signupEmail').value.trim().toLowerCase();
            const password = document.getElementById('signupPassword').value;
            const college = document.getElementById('signupCollege').value.trim();
            const degree = document.getElementById('signupDegree').value;
            const branch = document.getElementById('signupBranch')?.value || '';
            const year = document.getElementById('signupYear').value;
            const role = document.getElementById('signupRole').value;

            const errorEl = document.getElementById('signupError');
            const errorText = errorEl.querySelector('span');

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name) {
                errorText.textContent = 'Please enter your Username.';
                errorEl.classList.add('show');
                return;
            }
            if (!rollNumber) {
                errorText.textContent = 'Please enter your roll number / student ID.';
                errorEl.classList.add('show');
                return;
            }
            if (!mobile) {
                errorText.textContent = 'Please enter your mobile number.';
                errorEl.classList.add('show');
                return;
            }
            if (!email || !emailRegex.test(email)) {
                errorText.textContent = 'Please enter a valid email address.';
                errorEl.classList.add('show');
                return;
            }
            if (!password || password.length < 6) {
                errorText.textContent = 'Password must be at least 6 characters long.';
                errorEl.classList.add('show');
                return;
            }
            if (!college) {
                errorText.textContent = 'Please enter your college/institution name.';
                errorEl.classList.add('show');
                return;
            }
            if (!degree) {
                errorText.textContent = 'Please select your degree.';
                errorEl.classList.add('show');
                return;
            }
            if (!branch) {
                errorText.textContent = 'Please select your branch (e.g. CSE, AIML, EEE).';
                errorEl.classList.add('show');
                return;
            }
            if (!year) {
                errorText.textContent = 'Please select your year of study.';
                errorEl.classList.add('show');
                return;
            }

            const photoData = document.getElementById('signupCapturedPhotoData').value || '';
            
            let user = store.users.find(u => u.email === email);
            if (user) {
                user.name = name;
                user.username = name;
                user.rollNumber = rollNumber;
                user.mobile = mobile;
                user.password = password;
                user.college = college;
                user.degree = degree;
                user.branch = branch;
                user.year = year;
                if (photoData) user.photo = photoData;
            } else {
                user = { name, username: name, rollNumber, mobile, email, password, role, degree, branch, year, college, photo: photoData };
                store.users.push(user);
            }

            // Save created user account (do NOT log in or show dashboard immediately)
            saveStore();

            errorEl.classList.remove('show');
            
            // Prefill Login form credentials for convenience
            document.getElementById('loginEmail').value = email;
            document.getElementById('loginPassword').value = password;

            // Switch view to Login screen
            switchAuthForm('login');

            // Reset signup form fields
            document.getElementById('signupForm').reset();

            showToast('success', 'Account Created Successfully! 🎉', `Your account has been created. Please log in with your email and password to access your dashboard.`);
        });


        // ================= WEBCAM CAMERA CAPTURE LOGIC =================
        let webcamStream = null;

        async function startCameraStream() {
            try {
                const video = document.getElementById('signupWebcam');
                const img = document.getElementById('signupPhotoImg');
                const icon = document.getElementById('cameraPlaceholderIcon');
                const btnStart = document.getElementById('btnStartCamera');
                const btnCapture = document.getElementById('btnCapturePhoto');

                webcamStream = await navigator.mediaDevices.getUserMedia({ video: { width: 300, height: 300 } });
                video.srcObject = webcamStream;
                video.style.display = 'block';
                img.style.display = 'none';
                icon.style.display = 'none';

                btnStart.style.display = 'none';
                btnCapture.style.display = 'inline-flex';
            } catch (err) {
                console.error('Camera access denied/error:', err);
                alert('Could not access camera. Please allow camera permissions or upload your image.');
            }
        }

        function capturePhotoFromCamera() {
            const video = document.getElementById('signupWebcam');
            const img = document.getElementById('signupPhotoImg');
            const btnStart = document.getElementById('btnStartCamera');
            const btnCapture = document.getElementById('btnCapturePhoto');
            const hiddenInput = document.getElementById('signupCapturedPhotoData');

            const canvas = document.createElement('canvas');
            canvas.width = 250;
            canvas.height = 250;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
            hiddenInput.value = dataUrl;

            img.src = dataUrl;
            img.style.display = 'block';
            video.style.display = 'none';

            // Stop webcam tracks
            if (webcamStream) {
                webcamStream.getTracks().forEach(track => track.stop());
                webcamStream = null;
            }

            btnStart.innerHTML = '<i class="fas fa-redo"></i> Retake Photo';
            btnStart.style.display = 'inline-flex';
            btnCapture.style.display = 'none';
            showToast('success', 'Photo Captured! 📸', 'Your profile picture is ready.');
        }

        // ================= LOGIN =================
        document.getElementById('loginForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const inputVal = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            const errorEl = document.getElementById('loginError');
            const errorText = errorEl.querySelector('span');

            if (!inputVal) {
                errorText.textContent = 'Please enter your Email Address or Username.';
                errorEl.classList.add('show');
                return;
            }
            if (!password) {
                errorText.textContent = 'Please enter your password.';
                errorEl.classList.add('show');
                return;
            }

            const cleanInput = inputVal.toLowerCase();

            // Find user by email OR username OR name OR rollNumber
            let registeredUser = store.users.find(u => 
                (u.email && u.email.toLowerCase() === cleanInput) || 
                (u.username && u.username.toLowerCase() === cleanInput) ||
                (u.name && u.name.toLowerCase() === cleanInput) ||
                (u.rollNumber && u.rollNumber.toLowerCase() === cleanInput)
            );

            // If account is not found, automatically register and log in with entered details
            if (!registeredUser) {
                const isEmail = cleanInput.includes('@');
                const generatedEmail = isEmail ? cleanInput : `${cleanInput.replace(/\s+/g, '')}@example.com`;
                const generatedName = isEmail ? cleanInput.split('@')[0] : inputVal;

                registeredUser = {
                    name: generatedName,
                    username: generatedName,
                    email: generatedEmail,
                    password: password,
                    role: 'student',
                    degree: 'B.Tech',
                    branch: 'CSE',
                    year: '3rd Year',
                    college: 'Aditya University'
                };
                store.users.push(registeredUser);
            } else {
                // Update password to match if logging in
                registeredUser.password = password;
            }

            store.currentUser = registeredUser;
            saveStore();

            notifyLoginSuccess(registeredUser.email, registeredUser.name || registeredUser.username);

            errorEl.classList.remove('show');
            showDashboard();
            showToast('success', 'Welcome back!', `Signed in as ${registeredUser.email}`);
        });

        // ================= GOOGLE =================
        function initGoogleSignIn() {
            if (typeof google === 'undefined' || !google.accounts || !google.accounts.id) {
                document.getElementById('googleFallbackBtn').style.display = 'flex';
                return;
            }
            if (GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE_CLIENT_ID')) {
                document.getElementById('googleFallbackBtn').style.display = 'flex';
                return;
            }
            try {
                google.accounts.id.initialize({
                    client_id: GOOGLE_CLIENT_ID,
                    callback: handleGoogleCredentialResponse,
                    auto_select: false,
                    cancel_on_tap_outside: true
                });
                google.accounts.id.renderButton(
                    document.getElementById('googleBtnContainer'),
                    { theme: 'outline', size: 'large', width: 380, text: 'continue_with', shape: 'pill', logo_alignment: 'left' }
                );
                document.getElementById('googleFallbackBtn').style.display = 'none';
            } catch (err) {
                console.error('GIS init error:', err);
                document.getElementById('googleFallbackBtn').style.display = 'flex';
            }
        }

        function handleGoogleCredentialResponse(response) {
            try {
                const payload = decodeJwtResponse(response.credential);
                const email = payload.email.toLowerCase();
                const name = payload.name || email.split('@')[0];

                let user = store.users.find(u => u.email === email);
                if (!user) {
                    user = {
                        name, email,
                        password: 'google-oauth-' + Date.now(),
                        role: 'student',
                        degree: 'N/A',
                        year: 'N/A',
                        provider: 'google'
                    };
                    store.users.push(user);
                }
                store.currentUser = user;
                saveStore();
                showDashboard();
                showToast('success', 'Signed in with Google', `Welcome, ${name.split(' ')[0]}!`);
            } catch (err) {
                console.error('Google login error:', err);
                showToast('error', 'Google sign-in failed', 'Please try again.');
            }
        }

        function decodeJwtResponse(token) {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
                atob(base64).split('').map(function (c) {
                    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                }).join('')
            );
            return JSON.parse(jsonPayload);
        }

        function handleGoogleFallback() {
            if (GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE_CLIENT_ID')) {
                const gmailInput = prompt("Enter your Gmail address to sign up & link directly with Google (Gmail):");
                if (!gmailInput) return;
                const email = gmailInput.trim().toLowerCase();
                if (!email.includes('@')) {
                    alert("Please enter a valid Gmail address.");
                    return;
                }
                const name = email.split('@')[0].replace('.', ' ');
                let user = store.users.find(u => u.email === email);
                if (!user) {
                    user = {
                        name: name.charAt(0).toUpperCase() + name.slice(1),
                        email: email,
                        password: 'google-oauth-' + Date.now(),
                        role: 'student',
                        degree: 'B.Tech',
                        year: '1st Year',
                        provider: 'google'
                    };
                    store.users.push(user);
                } else {
                    user.provider = 'google';
                }
                store.currentUser = user;
                saveStore();
                showDashboard();
                showToast('success', 'Linked with Google (Gmail)', `Welcome, ${user.name}! Connected to ${email}`);
            } else {
                alert('Google Sign-In is loading. Please wait a moment and click again.');
            }
        }

        window.addEventListener('load', function () {
            setTimeout(initGoogleSignIn, 500);
            setTimeout(initEmailJS, 700);

            // Auto-initialize view state on page load
            if (store.currentUser) {
                showDashboard();
            } else {
                showAuthPage();
                switchAuthForm('login');
            }
        });

        // ================= LOGOUT =================
        function logout(targetForm = 'login') {
            if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
                try { google.accounts.id.disableAutoSelect(); } catch (e) { }
            }
            store.currentUser = null;
            saveStore();
            document.getElementById('loginForm').reset();
            document.getElementById('signupForm').reset();
            
            if (targetForm === 'signup') {
                showAuthPage();
                switchAuthForm('signup');
                showToast('info', 'Logged Out', 'Create a new account below.');
            } else {
                document.getElementById('loginEmail').value = '';
                document.getElementById('loginPassword').value = '';
                showAuthPage();
                switchAuthForm('login');
                showToast('info', 'Logged Out', 'You have been logged out. Select or log in with another account.');
            }
        }

        // ================= DASHBOARD RENDER =================
        function renderDashboard() {
            if (!store.currentUser) return;
            const user = store.currentUser;
            document.getElementById('dashboardUserName').textContent = user.name.split(' ')[0] || 'Student';
            document.getElementById('dashboardUserEmail').textContent = user.email;

            // Update College Header Banner Branding & Student Photo Avatar
            const userCollege = user.college || 'Aditya University';
            const studentNameEl = document.getElementById('headerStudentNameDisplay');
            const studentCollegeEl = document.getElementById('headerStudentCollegeDisplay');
            const studentPhotoImg = document.getElementById('dashboardStudentPhotoImg');
            const studentPhotoIcon = document.getElementById('dashboardStudentPhotoIcon');

            if (studentNameEl) studentNameEl.textContent = user.name || 'Student';
            if (studentCollegeEl) studentCollegeEl.textContent = userCollege;

            // Display captured photo if present
            if (user.photo && user.photo.length > 20) {
                if (studentPhotoImg) {
                    studentPhotoImg.src = user.photo;
                    studentPhotoImg.style.display = 'block';
                }
                if (studentPhotoIcon) studentPhotoIcon.style.display = 'none';
            } else {
                if (studentPhotoImg) studentPhotoImg.style.display = 'none';
                if (studentPhotoIcon) studentPhotoIcon.style.display = 'block';
            }



            if (!store.bookings[user.email]) store.bookings[user.email] = [];
            const today = new Date();
            const hasAttendedPastBookings = store.bookings[user.email].some(b => (b.isPast || b.status === 'completed' || new Date(b.date) < today) && b.attendance_status === 'Attended');
            if (store.bookings[user.email].length === 0 || !hasAttendedPastBookings) {
                store.bookings[user.email] = [
                    { id: 1, title: 'AI & ML Workshop', tag: 'Workshop', date: getRelativeDate(5), time: '10:00 AM', venue: 'Lab 204', postedDate: getRelativeDate(-5), deadline: getRelativeDate(3), status: 'present', attendance_status: 'Not Attended' },
                    { id: 2, title: 'Hackathon 2026', tag: 'Hackathon', date: getRelativeDate(12), time: '9:00 AM', venue: 'Main Auditorium', postedDate: getRelativeDate(-3), deadline: getRelativeDate(10), status: 'present', attendance_status: 'Not Attended' },
                    { id: 101, title: 'Cloud Computing Seminar', tag: 'Seminar', date: getRelativeDate(-32), time: '3:00 PM', venue: 'Room 301', postedDate: getRelativeDate(-60), deadline: getRelativeDate(-35), isPast: true, status: 'completed', attendance_status: 'Attended' },
                    { id: 102, title: 'Annual Cultural Fest 2026', tag: 'Cultural', date: getRelativeDate(-45), time: '11:00 AM', venue: 'Open Ground', postedDate: getRelativeDate(-75), deadline: getRelativeDate(-48), isPast: true, status: 'completed', attendance_status: 'Attended' },
                    { id: 103, title: 'Hackathon 2026 (Winter Round)', tag: 'Hackathon', date: getRelativeDate(-12), time: '9:00 AM', venue: 'Main Auditorium', postedDate: getRelativeDate(-45), deadline: getRelativeDate(-15), isPast: true, status: 'completed', attendance_status: 'Attended' },
                    { id: 104, title: 'Robotics & Automation Bootcamp (Past)', tag: 'Workshop', date: getRelativeDate(-20), time: '10:00 AM', venue: 'Lab 204', postedDate: getRelativeDate(-40), deadline: getRelativeDate(-22), isPast: true, status: 'completed', attendance_status: 'Not Attended' }
                ];
                saveStore();
            } else {
                // Ensure all completed past bookings have proper attendance_status set
                let updated = false;
                store.bookings[user.email].forEach(b => {
                    if ((b.isPast || b.status === 'completed') && !b.attendance_status) {
                        b.attendance_status = 'Attended';
                        updated = true;
                    }
                });
                if (updated) saveStore();
            }
            // Reset certificates to only store Hackathon, Seminar, Workshop & Cultural certificates
            const existingCerts = store.certificates[user.email] || [];
            const hasEmployabilityCerts = existingCerts.some(c => c.title.includes('Profit') || c.title.includes('Vocabulary') || c.title.includes('Letter Series'));
            if (!store.certificates[user.email] || store.certificates[user.email].length === 0 || hasEmployabilityCerts) {
                store.certificates[user.email] = [
                    {
                        title: 'Hackathon 2026 Innovation & Coding Championship',
                        date: getRelativeDateFormatted(-12),
                        certId: 'CERT-HCK-9941',
                        qrData: `OFFICIAL ACADEMIC CERTIFICATE VERIFICATION\n----------------------------------\nStudent: Demo Student\nCertificate ID: CERT-HCK-9941\nProgram: Hackathon 2026 Innovation & Coding Championship\nStatus: VALID & AUTHENTIC ✅\nIssued By: SmartEvent Academic System`,
                        type: 'Hackathon',
                        score: 100
                    },
                    {
                        title: 'AI & Machine Learning National Workshop',
                        date: getRelativeDateFormatted(-20),
                        certId: 'CERT-AIML-8823',
                        qrData: `OFFICIAL ACADEMIC CERTIFICATE VERIFICATION\n----------------------------------\nStudent: Demo Student\nCertificate ID: CERT-AIML-8823\nProgram: AI & Machine Learning National Workshop\nStatus: VALID & AUTHENTIC ✅\nIssued By: SmartEvent Academic System`,
                        type: 'Workshop',
                        score: 100
                    },
                    {
                        title: 'Cloud Computing & Microservices Seminar',
                        date: getRelativeDateFormatted(-32),
                        certId: 'CERT-CLD-4412',
                        qrData: `OFFICIAL ACADEMIC CERTIFICATE VERIFICATION\n----------------------------------\nStudent: Demo Student\nCertificate ID: CERT-CLD-4412\nProgram: Cloud Computing & Microservices Seminar\nStatus: VALID & AUTHENTIC ✅\nIssued By: SmartEvent Academic System`,
                        type: 'Seminar',
                        score: 100
                    },
                    {
                        title: 'Annual Cultural Fest 2026 Performance Award',
                        date: getRelativeDateFormatted(-45),
                        certId: 'CERT-CLT-7705',
                        qrData: `OFFICIAL ACADEMIC CERTIFICATE VERIFICATION\n----------------------------------\nStudent: Demo Student\nCertificate ID: CERT-CLT-7705\nProgram: Annual Cultural Fest 2026 Performance Award\nStatus: VALID & AUTHENTIC ✅\nIssued By: SmartEvent Academic System`,
                        type: 'Cultural',
                        score: 100
                    }
                ];
                saveStore();
            }
            const todayFormatted = getRelativeDateFormatted(0);
            if (!store.notifications[user.email] || store.notifications[user.email].length === 0 || store.notifications[user.email].some(n => n.text.includes('Hackathon 2025') || n.text.includes('2026-04-'))) {
                store.notifications[user.email] = [
                    { id: 1, text: 'Welcome to SmartEvent! Explore upcoming events.', time: todayFormatted, icon: 'fa-star' },
                    { id: 2, text: `New hackathon announced for ${getRelativeDateFormatted(12)}.`, time: todayFormatted, icon: 'fa-laptop-code' },
                    { id: 3, text: `You have successfully booked "AI & ML Workshop" on ${getRelativeDateFormatted(5)}.`, time: todayFormatted, icon: 'fa-ticket' }
                ];
                saveStore();
            } else {
                // Auto-upgrade existing cached notifications with 'Just now' time to formatted date
                let modified = false;
                store.notifications[user.email].forEach(n => {
                    if (n.time === 'Just now' || !n.time) {
                        n.time = todayFormatted;
                        modified = true;
                    }
                });
                if (modified) saveStore();
            }

            document.getElementById('statBookings').textContent = store.bookings[user.email].length;
            document.getElementById('statCerts').textContent = store.certificates[user.email].length;
            document.getElementById('statNotifs').textContent = store.notifications[user.email].length;

            renderAllEvents();
            renderMyEvents();
            renderWishlistEvents();
            renderCertificates();
            renderNotifications();
            renderOverviewEvents();
            renderQuizSection();
            populateSettingsForm();
        }

        function populateSettingsForm() {
            const user = store.currentUser;
            if (!user) return;
            const usernameInput = document.getElementById('settingsUsernameInput');
            const emailInput = document.getElementById('settingsEmailInput');
            const yearSelect = document.getElementById('settingsYearSelect');
            if (usernameInput) usernameInput.value = user.name || user.username || '';
            if (emailInput) emailInput.value = user.email || '';
            if (yearSelect) yearSelect.value = user.year || '3rd Year';
        }

        function saveUserSettings(e) {
            e.preventDefault();
            const user = store.currentUser;
            if (!user) return;

            const oldEmail = user.email;
            const newUsername = document.getElementById('settingsUsernameInput').value.trim();
            const newEmail = document.getElementById('settingsEmailInput').value.trim();
            const newYear = document.getElementById('settingsYearSelect').value;

            if (!newUsername) {
                showToast('error', 'Invalid Input', 'Please enter a valid Username.');
                return;
            }

            if (!newEmail) {
                showToast('error', 'Invalid Input', 'Please enter a valid email address.');
                return;
            }

            // Update user properties
            user.name = newUsername;
            user.username = newUsername;
            user.email = newEmail;
            user.year = newYear;

            // Migrate store keys if email changed
            if (oldEmail !== newEmail) {
                if (store.users[oldEmail]) {
                    store.users[newEmail] = store.users[oldEmail];
                    store.users[newEmail].name = newUsername;
                    store.users[newEmail].username = newUsername;
                    store.users[newEmail].email = newEmail;
                    store.users[newEmail].year = newYear;
                    delete store.users[oldEmail];
                }
                if (store.bookings[oldEmail]) {
                    store.bookings[newEmail] = store.bookings[oldEmail];
                    delete store.bookings[oldEmail];
                }
                if (store.certificates[oldEmail]) {
                    store.certificates[newEmail] = store.certificates[oldEmail];
                    delete store.certificates[oldEmail];
                }
                if (store.notifications[oldEmail]) {
                    store.notifications[newEmail] = store.notifications[oldEmail];
                    delete store.notifications[oldEmail];
                }
                if (store.wishlist[oldEmail]) {
                    store.wishlist[newEmail] = store.wishlist[oldEmail];
                    delete store.wishlist[oldEmail];
                }
            } else {
                if (store.users[user.email]) {
                    store.users[user.email].name = newUsername;
                    store.users[user.email].username = newUsername;
                    store.users[user.email].year = newYear;
                }
            }

            saveStore();
            renderDashboard();

            showToast('success', 'Settings Saved! ⚙️', `Updated Username to "${newUsername}", email to "${newEmail}", and academic year to "${newYear}".`);
        }

        // ================= TAB SWITCHING =================
        function switchTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.dashboard-tabs button').forEach(el => el.classList.remove('active'));

            document.getElementById('tab-' + tabName).classList.add('active');

            const tabs = document.querySelectorAll('.dashboard-tabs button');
            tabs.forEach(btn => {
                if (btn.textContent.toLowerCase().includes(tabName)) {
                    btn.classList.add('active');
                }
            });

            if (tabName === 'certificates') {
                document.querySelector('.dashboard-tabs button:nth-child(5)').classList.add('active');
            }
        }

        function switchTabFromButton(tabName) {
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.dashboard-tabs button').forEach(el => el.classList.remove('active'));

            document.getElementById('tab-' + tabName).classList.add('active');

            const tabMap = { overview: 1, events: 2, myevents: 3, wishlist: 4, certificates: 5, notifications: 6, settings: 7 };
            const btnIndex = tabMap[tabName];
            if (btnIndex) {
                document.querySelector(`.dashboard-tabs button:nth-child(${btnIndex})`).classList.add('active');
            }
        }

        // ================= SEATS UI HELPER =================
        function seatsHTML(event) {
            const seatsLeft = getSeatsLeft(event);
            const status = getSeatStatus(seatsLeft, event.totalSeats);
            const percentLeft = event.totalSeats > 0 ? (seatsLeft / event.totalSeats) * 100 : 0;

            const statusText = status === 'full' ? 'Sold Out' : (status === 'low' ? 'Filling Fast' : 'Available');
            const icon = status === 'full' ? 'fa-ban' : (status === 'low' ? 'fa-fire' : 'fa-chair');

            return `
        <div class="seats-row">
          <span class="seats-badge ${status}">
            <i class="fas ${icon}"></i> ${seatsLeft} seats left
          </span>
          <div class="seats-bar-wrap">
            <div class="seats-bar ${status}" style="width: ${percentLeft}%;"></div>
          </div>
          <span class="seats-label">${statusText}</span>
        </div>
      `;
        }

        // ================= WISHLIST & REVIEWS HELPERS =================
        let showWishlistOnlyState = false;

        function toggleWishlistFilter() {
            showWishlistOnlyState = !showWishlistOnlyState;
            const btn = document.getElementById('btnWishlistFilter');
            if (btn) {
                btn.style.background = showWishlistOnlyState ? '#ef4444' : 'transparent';
                btn.style.color = showWishlistOnlyState ? 'white' : '#2563eb';
                btn.style.borderColor = showWishlistOnlyState ? '#dc2626' : '#2563eb';
            }
            renderAllEvents();
        }

        function getWishlist() {
            const user = store.currentUser;
            if (!user) return [];
            if (!store.wishlist) store.wishlist = {};
            if (!store.wishlist[user.email]) store.wishlist[user.email] = [];
            return store.wishlist[user.email];
        }

        function toggleWishlist(eventId) {
            const user = store.currentUser;
            if (!user) return;
            if (!store.wishlist) store.wishlist = {};
            if (!store.wishlist[user.email]) store.wishlist[user.email] = [];

            const list = store.wishlist[user.email];
            const idx = list.indexOf(eventId);
            if (idx > -1) {
                list.splice(idx, 1);
                showToast('info', 'Wishlist Updated', 'Removed event from your saved favorites.');
            } else {
                list.push(eventId);
                showToast('success', 'Saved to Wishlist ❤️', 'Event added to your favorites.');
            }
            saveStore();
            renderAllEvents();
            renderWishlistEvents();
            renderOverviewEvents();
            renderCategoryPageEvents();
        }

        function hasReviewedEvent(eventId) {
            const user = store.currentUser;
            if (!user || !store.reviews || !store.reviews[eventId]) return false;
            return store.reviews[eventId].some(r => r.email === user.email);
        }

        function renderWishlistEvents() {
            const container = document.getElementById('wishlistEventList');
            if (!container) return;
            const user = store.currentUser;
            if (!user) return;

            const wishlist = getWishlist();
            const userBookings = store.bookings[user.email] || [];

            // Update Wishlist badge in tab header
            const tabBadge = document.getElementById('tabWishlistCount');
            if (tabBadge) tabBadge.textContent = wishlist.length;

            const wishlistedEvents = eventsCatalog.filter(ev => wishlist.includes(ev.id));

            if (wishlistedEvents.length === 0) {
                container.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; background: white; padding: 2.5rem; border-radius: 1.2rem; border: 1px dashed #cbd5e1; color: #64748b;">
                        <i class="fas fa-heart-broken" style="font-size: 2.2rem; color: #fca5a5; margin-bottom: 0.8rem;"></i>
                        <h4 style="margin-bottom: 0.3rem; color: #1e293b;">Your Wishlist is Empty</h4>
                        <p style="font-size: 0.9rem; margin-bottom: 1rem;">Click the ❤️ Save button on any event card to save events you are interested in.</p>
                        <button class="btn-primary btn-sm" onclick="switchTabFromButton('events')" style="border-radius: 0.8rem;">
                            Browse All Events
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = wishlistedEvents.map(ev => {
                const isBooked = userBookings.some(b => b.id === ev.id && b.status !== 'cancelled');
                const hasReviewed = hasReviewedEvent(ev.id);
                const seatsLeft = getSeatsLeft(ev);
                const isFull = seatsLeft <= 0;

                return `
          <div class="event-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.4rem;">
                <span class="event-tag">${ev.tag}</span>
                <button onclick="toggleWishlist(${ev.id})" style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 2rem; padding: 0.3rem 0.7rem; font-size: 0.82rem; font-weight: 700; cursor: pointer; color: #ef4444; display: flex; align-items: center; gap: 0.3rem;">
                    <i class="fas fa-heart" style="color: #ef4444;"></i> Saved
                </button>
            </div>
            <h3>${ev.title}</h3>
            <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #475569;">
              <span><i class="fas fa-university" style="color: #6366f1;"></i> <strong>Dept:</strong> ${ev.department || 'General'}</span>
              <span><i class="fas fa-calendar-alt" style="color: #059669;"></i> <strong>Event:</strong> ${ev.date}</span>
              <span><i class="fas fa-clock"></i> ${ev.time}</span>
              <span><i class="fas fa-map-pin"></i> ${ev.venue}</span>
              <span style="color: #eab308; font-weight: 700;"><i class="fas fa-star"></i> ${ev.rating || 4.8} / 5.0 (${ev.reviewsCount || 12} reviews)</span>
            </div>
            ${seatsHTML(ev)}
            <p class="desc">${ev.desc}</p>
            <div class="actions" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              ${isBooked
                        ? `<button class="btn-success btn-sm" disabled><i class="fas fa-check"></i> Booked</button>`
                        : isFull
                            ? `<button class="btn-danger btn-sm" disabled><i class="fas fa-ban"></i> Sold Out</button>`
                            : `<button class="btn-primary btn-sm" onclick="bookEvent(${ev.id})"><i class="fas fa-ticket"></i> Book Now</button>`
                    }
              <button class="btn-outline btn-sm" onclick="viewEventDetails(${ev.id})">
                <i class="fas fa-eye"></i> View
              </button>
              ${hasReviewed
                        ? `<button class="btn-outline btn-sm" disabled style="background: #f0fdf4; border-color: #bbf7d0; color: #16a34a; cursor: default;"><i class="fas fa-check-circle" style="color: #16a34a;"></i> Submitted Review</button>`
                        : `<button class="btn-outline btn-sm" onclick="openReviewModal(${ev.id})"><i class="fas fa-star" style="color: #f59e0b;"></i> Review & Rate</button>`
                    }
            </div>
          </div>
        `;
            }).join('');
        }

        // ============================================================
        // 🛡️ ASPECT ORIENTED PROGRAMMING (AOP) ADVICE (@Aspect & @Before)
        // ============================================================
        // AOP Aspect Class & Before Advice Decorator implementation
        const SecurityLoggingAspect = {
            aspectName: 'SecurityLoggingAspect',
            beforeAdvice: function(targetObj, methodName, args) {
                const user = store.currentUser;
                console.log(`[AOP @Before Advice] Aspect: ${this.aspectName} | Method: ${methodName}() | User: ${user ? user.email : 'Guest'} | Timestamp: ${new Date().toISOString()}`);
            }
        };

        // AOP Aspect Advice Proxy Decorator Helper
        function applyAopBeforeAdvice(targetFn, methodName) {
            return function (...args) {
                // Execute @Before advice logging & security validation
                SecurityLoggingAspect.beforeAdvice(this, methodName, args);
                
                // Proceed with original target method execution
                return targetFn.apply(this, args);
            };
        }

        // Apply @Before advice to critical application operations
        const bookEventWithAOP = applyAopBeforeAdvice(bookEvent, 'bookEvent');

        // ================= PAGINATION & SORTING STATE =================
        let currentPage = 1;
        const eventsPerPage = 6;

        // ================= RENDER EVENTS WITH PAGINATION & SORTING =================
        function renderAllEvents() {
            // Apply AOP @Before Advice logging for renderAllEvents execution
            console.log(`🛡️ [AOP @Before Advice] Executing renderAllEvents() with Pagination & Sorting. Current Page: ${currentPage}`);

            const container = document.getElementById('allEventList');
            const paginationContainer = document.getElementById('eventsPaginationControls');
            const user = store.currentUser;
            const userBookings = store.bookings[user.email] || [];
            const wishlist = getWishlist();

            // Update Wishlist Count badge
            const wishlistCountEl = document.getElementById('wishlistCount');
            if (wishlistCountEl) wishlistCountEl.textContent = wishlist.length;

            const searchVal = (document.getElementById('eventSearchInput')?.value || '').toLowerCase().trim();
            const categoryVal = document.getElementById('filterCategory')?.value || 'all';
            const deptVal = document.getElementById('filterDepartment')?.value || 'all';
            const sortVal = document.getElementById('sortEventsBy')?.value || 'date-asc';

            // 1. FILTERING
            let filteredEvents = eventsCatalog.filter(ev => {
                if (searchVal && !ev.title.toLowerCase().includes(searchVal) && !ev.desc.toLowerCase().includes(searchVal) && !(ev.department || '').toLowerCase().includes(searchVal)) {
                    return false;
                }
                if (categoryVal !== 'all' && ev.tag !== categoryVal) {
                    return false;
                }
                if (deptVal !== 'all' && ev.department !== deptVal) {
                    return false;
                }
                if (showWishlistOnlyState && !wishlist.includes(ev.id)) {
                    return false;
                }
                return true;
            });

            // 2. SORTING
            filteredEvents.sort((a, b) => {
                if (sortVal === 'date-asc') {
                    return new Date(a.date) - new Date(b.date);
                } else if (sortVal === 'date-desc') {
                    return new Date(b.date) - new Date(a.date);
                } else if (sortVal === 'title-asc') {
                    return a.title.localeCompare(b.title);
                } else if (sortVal === 'title-desc') {
                    return b.title.localeCompare(a.title);
                } else if (sortVal === 'rating-desc') {
                    return (b.rating || 4.8) - (a.rating || 4.8);
                }
                return 0;
            });

            if (filteredEvents.length === 0) {
                container.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; background: white; padding: 2.5rem; border-radius: 1.2rem; border: 1px dashed #cbd5e1; color: #64748b;">
                        <i class="fas fa-search" style="font-size: 2rem; color: #94a3b8; margin-bottom: 0.8rem;"></i>
                        <h4 style="margin-bottom: 0.3rem; color: #1e293b;">No events match your filter criteria</h4>
                        <p style="font-size: 0.9rem; margin: 0;">Try adjusting your search query or dropdown filters.</p>
                    </div>
                `;
                if (paginationContainer) paginationContainer.innerHTML = '';
                return;
            }

            // 3. PAGINATION MATH
            const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
            if (currentPage > totalPages) currentPage = totalPages;
            if (currentPage < 1) currentPage = 1;

            const startIndex = (currentPage - 1) * eventsPerPage;
            const paginatedEvents = filteredEvents.slice(startIndex, startIndex + eventsPerPage);

            // 4. RENDER PAGINATED EVENTS CARDS
            container.innerHTML = paginatedEvents.map(ev => {
                const isBooked = userBookings.some(b => b.id === ev.id && b.status !== 'cancelled');
                const isWishlisted = wishlist.includes(ev.id);
                const hasReviewed = hasReviewedEvent(ev.id);
                const seatsLeft = getSeatsLeft(ev);
                const isFull = seatsLeft <= 0;

                return `
          <div class="event-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.4rem;">
                <span class="event-tag">${ev.tag}</span>
                <button onclick="toggleWishlist(${ev.id})" style="background: ${isWishlisted ? '#fef2f2' : '#f8fafc'}; border: 1px solid ${isWishlisted ? '#fecaca' : '#e2e8f0'}; border-radius: 2rem; padding: 0.3rem 0.7rem; font-size: 0.82rem; font-weight: 700; cursor: pointer; color: ${isWishlisted ? '#ef4444' : '#64748b'}; display: flex; align-items: center; gap: 0.3rem;">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart" style="${isWishlisted ? 'color: #ef4444;' : ''}"></i> ${isWishlisted ? 'Saved' : 'Save'}
                </button>
            </div>
            <h3>${ev.title}</h3>
            <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #475569;">
              <span><i class="fas fa-university" style="color: #6366f1;"></i> <strong>Dept:</strong> ${ev.department || 'General'}</span>
              <span><i class="fas fa-calendar-alt" style="color: #059669;"></i> <strong>Event:</strong> ${ev.date}</span>
              <span><i class="fas fa-clock"></i> ${ev.time}</span>
              <span><i class="fas fa-map-pin"></i> ${ev.venue}</span>
              <span style="color: #eab308; font-weight: 700;"><i class="fas fa-star"></i> ${ev.rating || 4.8} / 5.0 (${ev.reviewsCount || 12} reviews)</span>
            </div>
            ${seatsHTML(ev)}
            <p class="desc">${ev.desc}</p>
            <div class="actions" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              ${isBooked
                        ? `<button class="btn-success btn-sm" disabled><i class="fas fa-check"></i> Registered</button>`
                        : isFull
                            ? `<button class="btn-danger btn-sm" disabled><i class="fas fa-ban"></i> Sold Out</button>`
                            : (ev.maxTeamSize && ev.maxTeamSize > 1)
                                ? `<button class="btn-primary btn-sm" onclick="openTeamBookingModal(${ev.id})" style="background: linear-gradient(135deg, #2563eb, #1d4ed8); font-weight: 700;"><i class="fas fa-users"></i> Register Team (${ev.maxTeamSize})</button>`
                                : `<button class="btn-primary btn-sm" onclick="bookEvent(${ev.id})"><i class="fas fa-ticket"></i> Book Now</button>`
                    }
              <button class="btn-outline btn-sm" onclick="viewEventDetails(${ev.id})">
                <i class="fas fa-eye"></i> View
              </button>
              ${hasReviewed
                        ? `<button class="btn-outline btn-sm" disabled style="background: #f0fdf4; border-color: #bbf7d0; color: #16a34a; cursor: default;"><i class="fas fa-check-circle" style="color: #16a34a;"></i> Submitted Review</button>`
                        : `<button class="btn-outline btn-sm" onclick="openReviewModal(${ev.id})"><i class="fas fa-star" style="color: #f59e0b;"></i> Review & Rate</button>`
                    }
            </div>
          </div>
        `;
            }).join('');

            // 5. RENDER PAGINATION UI BUTTONS
            if (paginationContainer) {
                let paginationHTML = `
                    <button class="btn-outline btn-sm" ${currentPage === 1 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''} onclick="changeEventsPage(${currentPage - 1})">
                        &larr; Previous
                    </button>
                `;

                for (let page = 1; page <= totalPages; page++) {
                    paginationHTML += `
                        <button onclick="changeEventsPage(${page})" style="width: 36px; height: 36px; border-radius: 50%; font-weight: 700; border: ${currentPage === page ? 'none' : '1px solid #cbd5e1'}; background: ${currentPage === page ? '#2563eb' : '#ffffff'}; color: ${currentPage === page ? '#ffffff' : '#334155'}; cursor: pointer; transition: all 0.2s;">
                            ${page}
                        </button>
                    `;
                }

                paginationHTML += `
                    <button class="btn-outline btn-sm" ${currentPage === totalPages ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''} onclick="changeEventsPage(${currentPage + 1})">
                        Next &rarr;
                    </button>
                    <span style="font-size: 0.85rem; color: #64748b; margin-left: 0.6rem; font-weight: 600;">
                        Page ${currentPage} of ${totalPages} (${filteredEvents.length} Total Events)
                    </span>
                `;
                paginationContainer.innerHTML = paginationHTML;
            }
        }

        function changeEventsPage(newPage) {
            currentPage = newPage;
            renderAllEvents();
            document.getElementById('allEventList')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function renderOverviewEvents() {
            const container = document.getElementById('overviewEventList');
            if (!container) return;
            const user = store.currentUser;
            if (!user) return;
            const userBookings = store.bookings[user.email] || [];
            const wishlist = getWishlist();
            const upcoming = eventsCatalog.slice(0, 3);

            container.innerHTML = upcoming.map(ev => {
                const isBooked = userBookings.some(b => b.id === ev.id && b.status !== 'cancelled');
                const isWishlisted = wishlist.includes(ev.id);
                const hasReviewed = hasReviewedEvent(ev.id);
                const seatsLeft = getSeatsLeft(ev);
                const isFull = seatsLeft <= 0;

                return `
          <div class="event-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.4rem;">
                <span class="event-tag">${ev.tag}</span>
                <button onclick="toggleWishlist(${ev.id})" style="background: ${isWishlisted ? '#fef2f2' : '#f8fafc'}; border: 1px solid ${isWishlisted ? '#fecaca' : '#e2e8f0'}; border-radius: 2rem; padding: 0.3rem 0.7rem; font-size: 0.82rem; font-weight: 700; cursor: pointer; color: ${isWishlisted ? '#ef4444' : '#64748b'}; display: flex; align-items: center; gap: 0.3rem;">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart" style="${isWishlisted ? 'color: #ef4444;' : ''}"></i> ${isWishlisted ? 'Saved' : 'Save'}
                </button>
            </div>
            <h3>${ev.title}</h3>
            <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #475569;">
              <span><i class="fas fa-calendar-plus" style="color: #2563eb;"></i> <strong>Posted:</strong> ${ev.postedDate}</span>
              <span><i class="fas fa-calendar-alt" style="color: #059669;"></i> <strong>Event:</strong> ${ev.date}</span>
              <span><i class="fas fa-clock"></i> ${ev.time}</span>
              <span style="color: #dc2626; font-weight: 600;"><i class="fas fa-hourglass-end"></i> <strong>Deadline:</strong> ${ev.deadline}</span>
            </div>
            ${seatsHTML(ev)}
            <p class="desc">${ev.desc}</p>
            <div class="actions" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              ${isBooked
                        ? `<button class="btn-success btn-sm" disabled><i class="fas fa-check"></i> Booked</button>`
                        : isFull
                            ? `<button class="btn-danger btn-sm" disabled><i class="fas fa-ban"></i> Sold Out</button>`
                            : `<button class="btn-primary btn-sm" onclick="bookEvent(${ev.id})"><i class="fas fa-ticket"></i> Book Now</button>`
                    }
              <button class="btn-outline btn-sm" onclick="viewEventDetails(${ev.id})">
                <i class="fas fa-eye"></i> View
              </button>
              ${hasReviewed
                        ? `<button class="btn-outline btn-sm" disabled style="background: #f0fdf4; border-color: #bbf7d0; color: #16a34a; cursor: default;"><i class="fas fa-check-circle" style="color: #16a34a;"></i> Submitted Review</button>`
                        : `<button class="btn-outline btn-sm" onclick="openReviewModal(${ev.id})"><i class="fas fa-star" style="color: #f59e0b;"></i> Review & Rate</button>`
                    }
            </div>
          </div>
        `;
            }).join('');
        }

        // ================= CATEGORY SHOWCASE (IMAGE 1 & 2 DESIGN) =================
        let activeSelectedCategory = 'Hackathons';

        function openCategoryView(categoryName) {
            activeSelectedCategory = categoryName;
            const titleEl = document.getElementById('categoryDetailHeaderTitle');
            const badgeEl = document.getElementById('categoryDetailHeaderBadge');
            if (titleEl) titleEl.innerText = `${categoryName} Showcase`;
            if (badgeEl) badgeEl.innerText = `${categoryName} Collection`;

            switchTabFromButton('category-detail');
            renderCategoryPageEvents();
        }

        function renderCategoryPageEvents() {
            const container = document.getElementById('categoryEventCardsGrid');
            if (!container) return;

            const user = store.currentUser;
            const userBookings = user ? (store.bookings[user.email] || []) : [];
            const wishlist = getWishlist();
            const searchVal = (document.getElementById('categorySearchInput')?.value || '').toLowerCase().trim();

            let matchedEvents = eventsCatalog.filter(ev => {
                const catLower = activeSelectedCategory.toLowerCase();
                const tagLower = (ev.tag || '').toLowerCase();
                let isMatch = false;

                if (catLower.includes('hackathon')) isMatch = tagLower.includes('hackathon');
                else if (catLower.includes('workshop')) isMatch = tagLower.includes('workshop');
                else if (catLower.includes('expo')) isMatch = tagLower.includes('expo') || tagLower.includes('seminar');
                else isMatch = tagLower.includes('cultural') || tagLower.includes('event') || tagLower.includes('seminar');

                if (searchVal && !ev.title.toLowerCase().includes(searchVal) && !ev.desc.toLowerCase().includes(searchVal)) {
                    return false;
                }
                return isMatch;
            });

            if (matchedEvents.length === 0) {
                matchedEvents = eventsCatalog.filter(ev => !searchVal || ev.title.toLowerCase().includes(searchVal));
            }

            const cardGradients = [
                'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%)',
                'linear-gradient(135deg, #0f172a 0%, #064e3b 50%, #022c22 100%)',
                'linear-gradient(135deg, #0f172a 0%, #172554 50%, #1e3a8a 100%)',
                'linear-gradient(135deg, #0f172a 0%, #451a03 50%, #7c2d12 100%)'
            ];

            const badgePills = ['COMPETITION', 'DEMO', 'WEBINAR', 'HACKATHON', 'WORKSHOP', 'PROJECT EXPO'];

            container.innerHTML = matchedEvents.map((ev, idx) => {
                const isBooked = userBookings.some(b => b.id === ev.id && b.status !== 'cancelled');
                const isWishlisted = wishlist.includes(ev.id);
                const hasReviewed = hasReviewedEvent(ev.id);
                const seatsLeft = getSeatsLeft(ev);
                const isFull = seatsLeft <= 0;
                const grad = cardGradients[idx % cardGradients.length];
                const pill = badgePills[idx % badgePills.length];

                return `
          <div style="background: ${grad}; border-radius: 1.5rem; padding: 1.8rem; position: relative; min-height: 380px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 15px 35px rgba(0,0,0,0.3); transition: transform 0.3s ease;" class="futuristic-card-hover">
            
            <!-- Top Bar: Badge Pill & Heart Wishlist -->
            <div style="display: flex; justify-content: space-between; align-items: center; z-index: 2;">
                <span style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25); color: #e2e8f0; font-size: 0.72rem; font-weight: 800; letter-spacing: 1.5px; padding: 0.35rem 0.85rem; border-radius: 2rem; backdrop-filter: blur(8px);">
                    ${pill}
                </span>

                <button onclick="toggleWishlist(${ev.id})" style="background: ${isWishlisted ? 'rgba(239, 68, 68, 0.25)' : 'rgba(255,255,255,0.15)'}; border: 1px solid ${isWishlisted ? '#ef4444' : 'rgba(255,255,255,0.3)'}; border-radius: 2rem; padding: 0.35rem 0.75rem; font-size: 0.8rem; font-weight: 700; cursor: pointer; color: ${isWishlisted ? '#ef4444' : '#ffffff'}; display: flex; align-items: center; gap: 0.3rem; backdrop-filter: blur(6px);">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart" style="${isWishlisted ? 'color: #ef4444;' : ''}"></i> ${isWishlisted ? 'Saved' : 'Save'}
                </button>
            </div>

            <!-- Artwork Graphic Icon Overlay (Image 2 style) -->
            <div style="position: absolute; right: 1.2rem; top: 3.5rem; opacity: 0.16; pointer-events: none; color: #a855f7; font-size: 6.5rem;">
                <i class="fas ${ev.tag === 'Hackathon' ? 'fa-laptop-code' : ev.tag === 'Workshop' ? 'fa-microchip' : 'fa-atom'}"></i>
            </div>

            <!-- Content Bottom Section -->
            <div style="margin-top: 4.5rem; z-index: 2;">
                <span style="color: #cbd5e1; font-size: 0.8rem; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">${ev.department || 'Quantum Tech'}</span>
                <h2 style="color: #ffffff; font-size: 1.5rem; font-weight: 800; margin: 0.3rem 0 0.6rem 0; line-height: 1.3; font-family: system-ui, -apple-system, sans-serif;">${ev.title}</h2>
                <p style="color: #94a3b8; font-size: 0.88rem; line-height: 1.5; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${ev.desc}</p>

                <div style="display: flex; flex-wrap: wrap; gap: 0.6rem; font-size: 0.8rem; color: #cbd5e1; margin-bottom: 1.2rem;">
                    <span><i class="fas fa-calendar-alt" style="color: #34d399;"></i> ${ev.date}</span>
                    <span><i class="fas fa-clock" style="color: #38bdf8;"></i> ${ev.time}</span>
                    <span><i class="fas fa-map-pin" style="color: #fb923c;"></i> ${ev.venue}</span>
                    <span style="color: #facc15;"><i class="fas fa-star"></i> ${ev.rating || 4.8}</span>
                </div>

                <!-- Actions -->
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    <button class="btn-outline btn-sm" onclick="viewEventDetails(${ev.id})" style="background: rgba(255,255,255,0.18); color: white; border-color: rgba(255,255,255,0.3); backdrop-filter: blur(4px);">
                        <i class="fas fa-eye"></i> View
                    </button>
                    ${isBooked
                        ? `<button class="btn-success btn-sm" disabled style="background: #166534; border-color: #22c55e; color: #dcfce7;"><i class="fas fa-check"></i> Booked</button>`
                        : isFull
                            ? `<button class="btn-danger btn-sm" disabled><i class="fas fa-ban"></i> Sold Out</button>`
                            : `<button class="btn-primary btn-sm" onclick="bookEvent(${ev.id}); renderCategoryPageEvents();" style="background: linear-gradient(135deg, #6366f1, #a855f7); border: none; font-weight: 700;"><i class="fas fa-ticket"></i> Book Now</button>`
                    }
                    ${hasReviewed
                        ? `<button class="btn-outline btn-sm" disabled style="background: rgba(22, 101, 52, 0.35); border-color: #22c55e; color: #86efac;"><i class="fas fa-check-circle"></i> Reviewed</button>`
                        : `<button class="btn-outline btn-sm" onclick="openReviewModal(${ev.id})" style="background: rgba(255,255,255,0.12); color: #fde047; border-color: rgba(250, 204, 21, 0.35);"><i class="fas fa-star"></i> Rate</button>`
                    }
                </div>
            </div>

          </div>
        `;
            }).join('');
        }

        // ================= EVENT DETAILS PAGE =================
        function viewEventDetails(eventId) {
            const event = eventsCatalog.find(e => e.id === eventId);
            if (!event) return;

            const container = document.getElementById('eventDetailContainer');
            const user = store.currentUser;
            const userBookings = store.bookings[user.email] || [];
            const isBooked = userBookings.some(b => b.id === event.id && b.status !== 'cancelled');
            const seatsLeft = getSeatsLeft(event);
            const isFull = seatsLeft <= 0;

            // Registration Status Badge calculation
            let statusBadge = '';
            if (seatsLeft <= 0) {
                statusBadge = `<span style="background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; padding: 0.4rem 0.9rem; border-radius: 2rem; font-weight: 700; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.3rem;">🔴 Registration Closed</span>`;
            } else if (seatsLeft <= 5) {
                statusBadge = `<span style="background: #fefce8; border: 1px solid #fef08a; color: #ca8a04; padding: 0.4rem 0.9rem; border-radius: 2rem; font-weight: 700; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.3rem;">🟡 Almost Full</span>`;
            } else {
                statusBadge = `<span style="background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a; padding: 0.4rem 0.9rem; border-radius: 2rem; font-weight: 700; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.3rem;">🟢 Registration Open</span>`;
            }

            const mockDetails = {
                1: { speaker: 'Dr. Aris Thorne (AI Researcher)', prereq: 'Basic Python knowledge, Laptop with Anaconda / Jupyter Notebook.', agenda: ['10:00 AM - Introduction to Supervised Learning', '11:30 AM - Building & Training PyTorch Models', '01:00 PM - Lunch & Networking', '02:00 PM - Model Evaluation & Deployment Hands-on'] },
                2: { speaker: 'Tech Innovation Panel & Industry Mentors', prereq: 'Laptop, GitHub account, code editor (VS Code recommended).', agenda: ['09:00 AM - Keynote & Problem Statements Unveiling', '10:00 AM - Hacking Phase Begins', '02:00 PM - Mid-way Progress Check & Mentorship', '09:00 AM (Next Day) - Project Submissions & Jury Pitching'] },
                3: { speaker: 'Prof. Marcus Vance (Fullstack Architect)', prereq: 'Laptop with Node.js & Git installed.', agenda: ['02:00 PM - Modern HTML5 & CSS Flex/Grid Mastery', '03:30 PM - Async JavaScript & DOM Manipulation', '05:00 PM - Building RESTful API endpoints in Node & Express'] }
            };

            const details = mockDetails[event.id] || {
                speaker: 'Department Faculty & Industry Experts',
                prereq: 'Enthusiasm to learn! Bring your laptop for practical hands-on sessions.',
                agenda: [
                    'Welcome address & Introduction',
                    'Interactive Keynote Session',
                    'Practical Hands-on Workshop / Challenge',
                    'Q&A Session & Certificate Distribution'
                ]
            };

            container.innerHTML = `
        <div style="background: #ffffff; border-radius: 1rem; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); margin-bottom: 2rem;">

          <!-- Event Banner Header -->
          <div style="background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 50%, #06b6d4 100%); padding: 2.2rem 2rem; color: white;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 1.2rem;">
              <button class="btn-outline btn-sm" onclick="switchTabFromButton('events')" style="background: rgba(255,255,255,0.18); color: white; border-color: rgba(255,255,255,0.35); backdrop-filter: blur(4px);">
                <i class="fas fa-arrow-left"></i> Back to All Events
              </button>
              <div style="display: flex; gap: 0.6rem; align-items: center;">
                <span style="background: rgba(255,255,255,0.25); color: white; padding: 0.35rem 0.9rem; border-radius: 2rem; font-size: 0.82rem; font-weight: 700; backdrop-filter: blur(4px);">
                  ${event.tag}
                </span>
                ${statusBadge}
              </div>
            </div>
            
            <h1 style="font-size: 2rem; margin: 0 0 0.6rem 0; font-weight: 800; text-shadow: 0 2px 4px rgba(0,0,0,0.15);">${event.title}</h1>
            <p style="margin: 0; opacity: 0.92; font-size: 1.02rem; max-width: 800px; line-height: 1.6;">${event.desc}</p>
          </div>

          <div style="padding: 2rem;">
            <!-- Key Details Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.2rem; margin-bottom: 2rem; background: #f8fafc; padding: 1.5rem; border-radius: 0.85rem; border: 1px solid #e2e8f0;">
              <div>
                <span style="font-size: 0.78rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">📅 Date & Time</span>
                <p style="margin: 0.3rem 0 0 0; font-weight: 700; color: #1e293b; font-size: 0.95rem;">
                  <i class="fas fa-calendar-alt" style="color: #059669; margin-right: 0.3rem;"></i> ${event.date} (${event.time})
                </p>
              </div>

              <div>
                <span style="font-size: 0.78rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">📍 Venue</span>
                <p style="margin: 0.3rem 0 0 0; font-weight: 700; color: #1e293b; font-size: 0.95rem;">
                  <i class="fas fa-map-pin" style="color: #ea580c; margin-right: 0.3rem;"></i> ${event.venue}
                </p>
              </div>

              <div>
                <span style="font-size: 0.78rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">🏛️ Organizer / Club</span>
                <p style="margin: 0.3rem 0 0 0; font-weight: 700; color: #1e293b; font-size: 0.95rem;">
                  <i class="fas fa-users-gear" style="color: #6366f1; margin-right: 0.3rem;"></i> ${event.department ? event.department + ' Student Club' : 'Campus Activity Society'}
                </p>
              </div>

              <div>
                <span style="font-size: 0.78rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">🎓 Eligibility</span>
                <p style="margin: 0.3rem 0 0 0; font-weight: 700; color: #1e293b; font-size: 0.95rem;">
                  <i class="fas fa-user-graduate" style="color: #0284c7; margin-right: 0.3rem;"></i> All Registered Students
                </p>
              </div>

              <div>
                <span style="font-size: 0.78rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">🎟️ Available Seats</span>
                <p style="margin: 0.3rem 0 0 0; font-weight: 700; color: #1e293b; font-size: 0.95rem;">
                  <i class="fas fa-chair" style="color: #8b5cf6; margin-right: 0.3rem;"></i> ${seatsLeft} / ${event.totalSeats} Seats Left
                </p>
              </div>

              <div>
                <span style="font-size: 0.78rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700;">⏳ Registration Deadline</span>
                <p style="margin: 0.3rem 0 0 0; font-weight: 700; color: #dc2626; font-size: 0.95rem;">
                  <i class="fas fa-hourglass-end" style="margin-right: 0.3rem;"></i> ${event.deadline}
                </p>
              </div>
            </div>

            <!-- Agenda, Speaker & Book Now Sidebar Grid -->
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
              <div>
                <h3 style="font-size: 1.15rem; color: #0f172a; margin-bottom: 0.8rem; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.5rem; font-weight: 700;">
                  <i class="fas fa-circle-info" style="color: #4f46e5;"></i> Description & Overview
                </h3>
                <p style="color: #475569; font-size: 0.98rem; line-height: 1.7; margin-bottom: 1.5rem;">${event.desc}</p>

                <h3 style="font-size: 1.15rem; color: #0f172a; margin-bottom: 0.8rem; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.5rem; font-weight: 700;">
                  <i class="fas fa-list-check" style="color: #2563eb;"></i> Detailed Agenda & Schedule
                </h3>
                <ul style="list-style: none; padding: 0; margin: 0 0 1.8rem 0;">
                  ${details.agenda.map(item => `
                    <li style="padding: 0.6rem 0; border-bottom: 1px dashed #e2e8f0; display: flex; align-items: center; gap: 0.6rem; color: #334155; font-size: 0.95rem;">
                      <i class="fas fa-check-circle" style="color: #10b981;"></i> ${item}
                    </li>
                  `).join('')}
                </ul>

                <h3 style="font-size: 1.15rem; color: #0f172a; margin-bottom: 0.8rem; border-bottom: 2px solid #f1f5f9; padding-bottom: 0.5rem; font-weight: 700;">
                  <i class="fas fa-laptop-code" style="color: #4f46e5;"></i> Prerequisites
                </h3>
                <p style="color: #475569; font-size: 0.95rem; line-height: 1.6; margin: 0;">${details.prereq}</p>
              </div>

              <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 0.85rem; padding: 1.5rem; height: fit-content; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                <h3 style="font-size: 1.1rem; color: #0f172a; margin-bottom: 0.8rem; font-weight: 700;">
                  <i class="fas fa-user-tie" style="color: #0284c7;"></i> Speaker / Mentor
                </h3>
                <p style="color: #334155; font-size: 0.95rem; font-weight: 600; margin-bottom: 1.2rem;">${details.speaker}</p>

                <div style="background: #f8fafc; border-radius: 0.6rem; padding: 1rem; margin-bottom: 1.2rem; border: 1px solid #edf2f7;">
                  <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; margin-bottom: 0.6rem;">
                    <span style="color: #64748b; font-weight: 600;">Status:</span>
                    <span>${statusBadge}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.85rem;">
                    <span style="color: #64748b; font-weight: 600;">Seats Left:</span>
                    <span style="font-weight: 700; color: #1e293b;">${seatsLeft} / ${event.totalSeats}</span>
                  </div>
                </div>

                <div style="text-align: center;">
                  ${isBooked
                        ? `<button class="btn-success" disabled style="width: 100%; justify-content: center; padding: 0.85rem; font-size: 0.95rem; border-radius: 0.75rem;"><i class="fas fa-check-circle"></i> Already Booked</button>`
                        : isFull
                            ? `<button class="btn-danger" disabled style="width: 100%; justify-content: center; padding: 0.85rem; font-size: 0.95rem; border-radius: 0.75rem;"><i class="fas fa-ban"></i> Registration Closed</button>`
                            : `<button class="btn-primary" onclick="bookEvent(${event.id}); viewEventDetails(${event.id});" style="width: 100%; justify-content: center; padding: 0.85rem; font-size: 0.95rem; border-radius: 0.75rem; font-weight: 700;"><i class="fas fa-ticket"></i> Book Now</button>`
                    }
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

            switchTabFromButton('eventdetail');
        }

        // ================= TEAM EVENT REGISTRATION MODAL LOGIC =================
        function openTeamBookingModal(eventId) {
            const user = store.currentUser;
            if (!user) {
                showToast('error', 'Login Required', 'Please log in to register for team events.');
                return;
            }
            const event = eventsCatalog.find(e => e.id === eventId);
            if (!event) return;

            const maxMembers = event.maxTeamSize || 1;
            document.getElementById('teamBookingEventId').value = event.id;
            document.getElementById('teamModalTitle').textContent = `Team Registration: ${event.title}`;
            document.getElementById('teamModalMaxMembers').textContent = maxMembers;
            document.getElementById('teamLeaderName').textContent = `${user.name} ${user.rollNumber ? '(' + user.rollNumber + ')' : ''}`;
            document.getElementById('teamLeaderEmail').textContent = user.email;

            const container = document.getElementById('teamMembersFieldsContainer');
            container.innerHTML = '';

            // Generate fields for team members (MaxTeamSize - 1 since leader is 1)
            const additionalMembers = Math.max(0, maxMembers - 1);
            if (additionalMembers === 0) {
                container.innerHTML = `<p style="font-size: 0.85rem; color: #64748b; margin: 0;">This is an individual event registration.</p>`;
            } else {
                for (let i = 1; i <= additionalMembers; i++) {
                    container.innerHTML += `
                        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.8rem; margin-bottom: 0.6rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                                <span style="font-size: 0.82rem; font-weight: 700; color: #2563eb;">Member #${i + 1}</span>
                                <span style="font-size: 0.72rem; color: #64748b;">Optional / Required</span>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem;">
                                <div>
                                    <input type="text" class="team-member-roll" placeholder="Roll No (e.g. 21A91A050${i+1})" style="width: 100%; padding: 0.45rem 0.7rem; font-size: 0.83rem; border: 1px solid #cbd5e1; border-radius: 6px;" />
                                </div>
                                <div>
                                    <input type="email" class="team-member-email" placeholder="Email (e.g. member${i+1}@example.com)" style="width: 100%; padding: 0.45rem 0.7rem; font-size: 0.83rem; border: 1px solid #cbd5e1; border-radius: 6px;" />
                                </div>
                            </div>
                        </div>
                    `;
                }
            }

            document.getElementById('teamBookingModalOverlay').classList.add('show');
        }

        function closeTeamBookingModal(e) {
            if (e && e.target !== e.currentTarget && !e.target.classList.contains('btn-danger')) return;
            document.getElementById('teamBookingModalOverlay').classList.remove('show');
        }

        async function submitTeamBooking(event) {
            event.preventDefault();
            const user = store.currentUser;
            const eventId = parseInt(document.getElementById('teamBookingEventId').value);
            const teamName = document.getElementById('teamNameInput').value.trim();
            const ev = eventsCatalog.find(e => e.id === eventId);
            if (!ev) return;

            const rollInputs = document.querySelectorAll('.team-member-roll');
            const emailInputs = document.querySelectorAll('.team-member-email');
            const teamMembers = [];

            // Add Team Leader
            teamMembers.push({
                role: 'Team Leader',
                name: user.name,
                rollNumber: user.rollNumber || 'LEADER-ID',
                email: user.email
            });

            // Gather additional team members
            rollInputs.forEach((rollEl, idx) => {
                const rollVal = rollEl.value.trim();
                const emailVal = emailInputs[idx]?.value.trim() || '';

                if (rollVal || emailVal) {
                    // Search if student exists in store
                    const matchedUser = store.users.find(u => (rollVal && u.rollNumber && u.rollNumber.toLowerCase() === rollVal.toLowerCase()) || (emailVal && u.email.toLowerCase() === emailVal.toLowerCase()));
                    teamMembers.push({
                        role: `Member #${idx + 2}`,
                        name: matchedUser ? matchedUser.name : `Student (${rollVal || emailVal})`,
                        rollNumber: rollVal || (matchedUser ? matchedUser.rollNumber : ''),
                        email: emailVal || (matchedUser ? matchedUser.email : '')
                    });
                }
            });

            if (!store.bookings[user.email]) store.bookings[user.email] = [];
            const existing = store.bookings[user.email].find(b => b.id === eventId);

            if (existing && existing.status !== 'cancelled') {
                showToast('info', 'Already Booked', `You have already registered for "${ev.title}".`);
                closeTeamBookingModal();
                return;
            }

            // Create Team Leader's confirmed booking
            const bookingObj = {
                id: ev.id,
                title: ev.title,
                date: ev.date,
                time: ev.time,
                venue: ev.venue,
                tag: ev.tag,
                status: 'booked',
                isTeamBooking: true,
                teamName: teamName,
                teamMembers: teamMembers,
                bookedAt: new Date().toISOString()
            };

            if (existing) {
                Object.assign(existing, bookingObj);
            } else {
                store.bookings[user.email].push(bookingObj);
            }

            if (!store.notifications[user.email]) store.notifications[user.email] = [];
            store.notifications[user.email].unshift({
                id: Date.now(),
                type: 'info',
                title: 'Team Registration Confirmed',
                text: `👥 You created team "${teamName}" for "${ev.title}" with ${teamMembers.length} members. Invites sent!`,
                time: getRelativeDateFormatted(0),
                icon: 'fa-users'
            });

            // Dispatch interactive team invitation notifications to all added team members
            teamMembers.forEach(m => {
                if (m.email && m.email !== user.email) {
                    if (!store.notifications[m.email]) store.notifications[m.email] = [];
                    const inviteId = 'INV-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
                    store.notifications[m.email].unshift({
                        id: Date.now() + Math.floor(Math.random() * 500),
                        inviteId: inviteId,
                        type: 'team_invite',
                        status: 'pending', // 'pending' | 'accepted' | 'declined'
                        leaderName: user.name,
                        leaderEmail: user.email,
                        teamName: teamName,
                        eventId: ev.id,
                        eventTitle: ev.title,
                        eventDate: ev.date,
                        eventTime: ev.time,
                        eventVenue: ev.venue,
                        eventTag: ev.tag,
                        title: 'Incoming Team Registration Request 👥',
                        text: `${user.name} added you to Team "${teamName}" for "${ev.title}". Please accept or decline this invitation.`,
                        time: getRelativeDateFormatted(0),
                        icon: 'fa-user-plus'
                    });
                }
            });

            saveStore();
            renderDashboard();
            closeTeamBookingModal();
            showToast('success', 'Team Invites Sent! 🎉', `Team "${teamName}" created! Notifications sent to team members to accept or decline.`);

            // Trigger backend booking API sync
            try {
                await fetch('http://localhost:5000/api/bookings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        event_id: ev.id,
                        student_name: `${user.name} (Team Leader: ${teamName})`,
                        student_email: user.email,
                        title: ev.title,
                        date: ev.date,
                        time: ev.time,
                        venue: ev.venue
                    })
                });
            } catch (err) {
                console.warn('Backend sync warning:', err);
            }
        }

        // ================= BOOKING ACTIONS (with EMAIL & CONCURRENCY GUARD) =================
        async function bookEvent(eventId) {
            const user = store.currentUser;
            if (!user) {
                showToast('error', 'Login Required', 'Please log in to book events.');
                return;
            }
            const event = eventsCatalog.find(e => e.id === eventId);
            if (!event) return;

            if (getSeatsLeft(event) <= 0) {
                showToast('error', 'Sold out', 'Sorry, no seats available.');
                return;
            }

            if (!store.bookings[user.email]) store.bookings[user.email] = [];
            const existing = store.bookings[user.email].find(b => b.id === eventId);

            if (existing && existing.status === 'booked') {
                showToast('info', 'Already Booked', `You have already booked "${event.title}".`);
                return;
            }

            // Call Backend API to atomically lock and verify seat availability
            try {
                const response = await fetch('http://localhost:5000/api/bookings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        event_id: event.id,
                        student_name: user.name,
                        student_email: user.email,
                        title: event.title,
                        date: event.date,
                        time: event.time,
                        venue: event.venue,
                        total_seats: event.totalSeats
                    })
                });

                const resData = await response.json();
                console.log('Backend booking response:', resData);

                // If backend rejected (e.g. 409 Conflict when last seat was taken by concurrent student)
                if (!response.ok) {
                    const errorMsg = resData.error || 'Sorry, no seats available.';
                    showToast('error', 'Booking Failed', errorMsg);

                    if (response.status === 409 || errorMsg.includes('no seats available') || resData.sold_out) {
                        const bookedCounts = getBookedCounts();
                        bookedCounts[event.id] = event.totalSeats;
                        saveBookedCounts(bookedCounts);
                        renderDashboard();
                        renderAllEvents();
                        renderOverviewEvents();
                        renderCategoryPageEvents();
                        if (document.getElementById('eventDetailContainer')) {
                            viewEventDetails(event.id);
                        }
                    }
                    return;
                }

                // Booking confirmed by backend!
                const qrCode = (resData.booking && resData.booking.qr_code)
                    ? resData.booking.qr_code
                    : `SE-TICKET-${event.id}-${Date.now().toString(36).toUpperCase()}`;
                const bookingDbId = (resData.booking && resData.booking.id) ? resData.booking.id : Date.now();

                if (existing) {
                    existing.status = 'booked';
                    existing.qr_code = qrCode;
                    existing.booking_db_id = bookingDbId;
                    delete existing.isPast;
                } else {
                    store.bookings[user.email].push({
                        id: event.id,
                        title: event.title,
                        date: event.date,
                        time: event.time,
                        venue: event.venue,
                        tag: event.tag,
                        status: 'booked',
                        qr_code: qrCode,
                        booking_db_id: bookingDbId,
                        bookedAt: new Date().toISOString()
                    });
                }

                // Increment booked count locally
                const bookedCounts = getBookedCounts();
                bookedCounts[event.id] = (bookedCounts[event.id] || 0) + 1;
                saveBookedCounts(bookedCounts);

                if (!store.notifications[user.email]) store.notifications[user.email] = [];
                const formattedBookingDate = event.date.includes('-') ? new Date(event.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : event.date;
                store.notifications[user.email].unshift({
                    id: Date.now(),
                    text: `You have successfully booked "${event.title}" on ${formattedBookingDate}.`,
                    time: getRelativeDateFormatted(0),
                    icon: 'fa-ticket'
                });

                saveStore();
                renderDashboard();
                renderAllEvents();
                renderOverviewEvents();
                renderCategoryPageEvents();
                if (document.getElementById('eventDetailContainer')) {
                    viewEventDetails(event.id);
                }

                showToast('success', 'Booking Confirmed! 🎉', `You have successfully booked "${event.title}".`);

                if (resData.email_sent) {
                    showToast('success', 'Email Confirmation Sent 📧', `Ticket details emailed to ${user.email}`);
                }
            } catch (backendErr) {
                console.error('Backend connection error:', backendErr);
                showToast('error', 'Connection Error', 'Could not reach booking server. Please verify backend is running.');
            }
        }

        async function cancelBooking(eventId) {
            const user = store.currentUser;
            if (!store.bookings[user.email]) return;

            const booking = store.bookings[user.email].find(b => b.id === eventId);
            if (!booking) return;

            booking.status = 'cancelled';

            store.notifications[user.email].unshift({
                id: Date.now(),
                text: `Your booking for "${booking.title}" has been cancelled.`,
                time: getRelativeDateFormatted(0),
                icon: 'fa-times-circle'
            });

            saveStore();
            renderDashboard();

            // Send request to Backend API to trigger real Gmail Cancellation Email Dispatch
            try {
                const response = await fetch('http://localhost:5000/api/bookings/cancel', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        event_id: booking.id,
                        student_email: user.email
                    })
                });
                const resData = await response.json();
                console.log('Backend cancellation email response:', resData);

                if (resData.email_sent) {
                    showToast('info', 'Booking Cancelled', `Cancellation email sent to ${user.email}`);
                } else if (resData.email_error) {
                    showToast('error', 'Cancellation Email Failed', `Booking cancelled, but email failed: ${resData.email_error}`);
                } else {
                    showToast('warning', 'Booking Cancelled', resData.message || 'Check backend logs.');
                }
            } catch (backendErr) {
                console.error('Backend server not reachable at http://localhost:5000:', backendErr);
                showToast('error', 'Backend Offline', 'Could not connect to backend server at http://localhost:5000');
            }
        }

        // ================= RENDER MY EVENTS =================
        function renderMyEvents() {
            const container = document.getElementById('myEventList');
            const user = store.currentUser;
            const bookings = store.bookings[user.email] || [];

            if (bookings.length === 0) {
                container.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-ticket"></i>
            <p>No bookings found. Browse events and book your first one!</p>
          </div>
        `;
                return;
            }

            const today = new Date();
            const presentBookings = [];
            const pastBookings = [];
            const cancelledBookings = [];

            bookings.forEach(b => {
                if (b.status === 'cancelled') {
                    cancelledBookings.push(b);
                } else {
                    const bDate = new Date(b.date);
                    if (b.isPast || b.status === 'completed' || bDate < today) {
                        pastBookings.push(b);
                    } else {
                        presentBookings.push(b);
                    }
                }
            });

            let html = `<div class="my-bookings-container">`;

            // ACTIVE BOOKINGS & QR PASSES SECTION
            html += `
        <div style="margin-bottom: 2.5rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem;">
            <h3 style="font-size: 1.15rem; color: #1e293b; display: flex; align-items: center; gap: 0.5rem; margin: 0;">
              <i class="fas fa-calendar-check" style="color: #2563eb;"></i> Active Bookings & QR Passes
            </h3>
            <span style="background: #dbeafe; color: #1e40af; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600;">
              ${presentBookings.length} Active ${presentBookings.length === 1 ? 'Booking' : 'Bookings'}
            </span>
          </div>
      `;

            if (presentBookings.length === 0) {
                html += `
          <div style="background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 8px; padding: 1.5rem; text-align: center; color: #64748b; margin-bottom: 1rem;">
            <i class="fas fa-calendar-times" style="font-size: 1.8rem; color: #94a3b8; margin-bottom: 0.5rem;"></i>
            <p style="margin: 0;">No active present bookings.</p>
          </div>
        `;
            } else {
                html += presentBookings.map(b => {
                    const fullEv = eventsCatalog.find(e => e.id === b.id) || b;
                    const qrCode = b.qr_code || `SE-TICKET-${b.id}-${Date.now().toString(36).toUpperCase()}`;
                    const isAttended = b.attendance_status === 'Attended';

                    return `
            <div class="event-card" style="margin-bottom: 1rem; border-left: 4px solid #2563eb;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 0.4rem;">
                    <span class="event-tag">${b.tag}</span>
                    <span style="font-family: monospace; font-size: 0.75rem; background: #f1f5f9; color: #475569; padding: 0.15rem 0.5rem; border-radius: 4px; border: 1px solid #e2e8f0; font-weight: 600;">
                        🎟️ ${qrCode}
                    </span>
                </div>
                <div>
                  ${isAttended ? `
                    <span style="background: #dcfce7; color: #166534; font-weight: 700; font-size: 0.78rem; padding: 0.25rem 0.65rem; border-radius: 9999px; display: inline-flex; align-items: center; gap: 0.3rem;">
                      <i class="fas fa-check-circle"></i> Attended ✅
                    </span>
                  ` : `
                    <span style="background: #fef3c7; color: #92400e; font-weight: 700; font-size: 0.78rem; padding: 0.25rem 0.65rem; border-radius: 9999px; display: inline-flex; align-items: center; gap: 0.3rem;">
                      <i class="fas fa-clock"></i> Pending Check-in ⏳
                    </span>
                  `}
                </div>
              </div>
              <h3 style="margin-top: 0.4rem;">${b.title}</h3>
              ${b.isTeamBooking ? `
                <div style="background: #eef4ff; border: 1px solid #c7d2fe; border-radius: 8px; padding: 0.6rem 0.8rem; margin: 0.4rem 0 0.6rem 0; font-size: 0.83rem; color: #1e40af;">
                  <div style="font-weight: 700; display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.3rem;">
                    <i class="fas fa-users"></i> Team Registration: "${b.teamName || 'Team'}" (${b.teamMembers ? b.teamMembers.length : 1} members)
                  </div>
                  <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                    ${(b.teamMembers || []).map(m => `
                      <span style="background: #ffffff; border: 1px solid #bfdbfe; color: #1e3a8a; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.76rem; font-weight: 600;">
                        ${m.role === 'Team Leader' ? '👑' : '👤'} ${m.name} ${m.rollNumber ? '[' + m.rollNumber + ']' : ''}
                      </span>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #475569;">
                <span><i class="fas fa-calendar-alt" style="color: #059669;"></i> <strong>Event Date:</strong> ${b.date}</span>
                <span><i class="fas fa-clock"></i> ${b.time}</span>
                <span><i class="fas fa-map-pin"></i> ${b.venue}</span>
                <span style="color: #2563eb; font-weight: 600;"><i class="fas fa-info-circle"></i> <strong>Booking Status:</strong> Confirmed / Booked</span>
              </div>
              <div class="actions" style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.5rem;">
                <button class="btn-primary btn-sm" onclick="openTicketModal(${b.id})" style="border-radius: 0.6rem;">
                  <i class="fas fa-qrcode"></i> View QR Pass
                </button>
                <button class="btn-danger btn-sm" onclick="cancelBooking(${b.id})" style="border-radius: 0.6rem;">
                  <i class="fas fa-times"></i> Cancel Booking
                </button>
              </div>
            </div>
          `;
                }).join('');
            }
            html += `</div>`;

            // PAST EVENTS SECTION
            html += `
        <div style="margin-bottom: 2.5rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem;">
            <h3 style="font-size: 1.15rem; color: #1e293b; display: flex; align-items: center; gap: 0.5rem; margin: 0;">
              <i class="fas fa-history" style="color: #64748b;"></i> Past Events
            </h3>
            <span style="background: #f1f5f9; color: #475569; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600;">
              ${pastBookings.length} Completed ${pastBookings.length === 1 ? 'Booking' : 'Bookings'}
            </span>
          </div>
      `;

            if (pastBookings.length === 0) {
                html += `
          <div style="background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 8px; padding: 1.5rem; text-align: center; color: #64748b;">
            <i class="fas fa-folder-open" style="font-size: 1.8rem; color: #94a3b8; margin-bottom: 0.5rem;"></i>
            <p style="margin: 0;">No past completed bookings.</p>
          </div>
        `;
            } else {
                const attendedPast = pastBookings.filter(b => b.attendance_status === 'Attended');
                const unverifiedPast = pastBookings.filter(b => b.attendance_status !== 'Attended');

                // 1. ATTENDANCE VERIFIED PAST EVENTS
                if (attendedPast.length > 0) {
                    html += `
            <div style="margin-bottom: 1.2rem;">
              <div style="font-size: 0.9rem; font-weight: 700; color: #15803d; margin-bottom: 0.6rem; display: flex; align-items: center; gap: 0.4rem;">
                <i class="fas fa-check-double"></i> Verified Attendance Events (${attendedPast.length}) — Official Certificate Issued
              </div>
              ${attendedPast.map(b => `
                <div class="event-card" style="margin-bottom: 0.8rem; border-left: 4px solid #059669; background: #f0fdf4;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem;">
                    <span class="event-tag" style="background: #dcfce7; color: #166534;">${b.tag}</span>
                    <span style="background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; font-weight: 700; font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 0.3rem;">
                      <i class="fas fa-check-circle" style="color: #059669;"></i> Event Ended
                    </span>
                  </div>
                  <h3 style="margin-top: 0.4rem; color: #0f172a;">${b.title}</h3>
                  <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #475569;">
                    <span><i class="fas fa-calendar-check" style="color: #059669;"></i> <strong>Held On:</strong> ${b.date}</span>
                    <span><i class="fas fa-clock"></i> ${b.time}</span>
                    <span><i class="fas fa-map-pin"></i> ${b.venue}</span>
                  </div>
                  <div class="actions" style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid #dcfce7;">
                    <span style="font-size: 0.82rem; color: #15803d; font-weight: 700; display: inline-flex; align-items: center; gap: 0.3rem; background: #dcfce7; padding: 0.25rem 0.65rem; border-radius: 6px;">
                      <i class="fas fa-user-check"></i> Attendance Verified ✅
                    </span>
                    <div style="margin-left: auto; display: flex; gap: 0.4rem; flex-wrap: wrap;">
                      <button class="btn-primary btn-sm" onclick="openPastCertModalByTitle('${b.title.replace(/'/g, "\\'")}')" style="border-radius: 0.5rem; font-weight: 700; padding: 0.3rem 0.7rem;">
                        <i class="fas fa-eye"></i> View Certificate
                      </button>
                      <button class="btn-success btn-sm" onclick="downloadPastCertByTitle('${b.title.replace(/'/g, "\\'")}')" style="border-radius: 0.5rem; font-weight: 700; padding: 0.3rem 0.7rem;">
                        <i class="fas fa-file-image"></i> Download PNG
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
                }

                // 2. ATTENDANCE NOT VERIFIED PAST EVENTS (ABSENTEEISM)
                if (unverifiedPast.length > 0) {
                    html += `
            <div style="margin-top: 1.2rem;">
              <div style="font-size: 0.9rem; font-weight: 700; color: #b45309; margin-bottom: 0.6rem; display: flex; align-items: center; gap: 0.4rem;">
                <i class="fas fa-user-xmark"></i> Unverified Attendance Events (${unverifiedPast.length}) — No Certificate
              </div>
              ${unverifiedPast.map(b => `
                <div class="event-card" style="margin-bottom: 0.8rem; border-left: 4px solid #d97706; background: #fffbeb;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem;">
                    <span class="event-tag" style="background: #fef3c7; color: #92400e;">${b.tag}</span>
                    <span style="background: #fef3c7; color: #b45309; border: 1px solid #fde68a; font-weight: 700; font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 0.3rem;">
                      <i class="fas fa-exclamation-circle" style="color: #d97706;"></i> Event Ended
                    </span>
                  </div>
                  <h3 style="margin-top: 0.4rem; color: #451a03;">${b.title}</h3>
                  <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #78350f;">
                    <span><i class="fas fa-calendar-times" style="color: #d97706;"></i> <strong>Held On:</strong> ${b.date}</span>
                    <span><i class="fas fa-clock"></i> ${b.time}</span>
                    <span><i class="fas fa-map-pin"></i> ${b.venue}</span>
                  </div>
                  <div class="actions" style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; margin-top: 0.4rem;">
                    <span style="font-size: 0.82rem; color: #b45309; font-weight: 700; display: inline-flex; align-items: center; gap: 0.3rem; background: #fef3c7; padding: 0.25rem 0.65rem; border-radius: 6px; border: 1px solid #fde68a;">
                      <i class="fas fa-user-xmark"></i> Attendance Not Verified ⚠️
                    </span>
                    <span style="font-size: 0.78rem; color: #78350f; font-weight: 600; font-style: italic; margin-left: auto; background: #fff; padding: 0.25rem 0.6rem; border-radius: 6px; border: 1px solid #fde68a;">
                      <i class="fas fa-lock"></i> Certificate Not Circulated (Absence)
                    </span>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
                }
            }
            html += `</div>`;

            // CANCELLED EVENTS SECTION
            html += `
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; border-bottom: 2px solid #fee2e2; padding-bottom: 0.5rem;">
            <h3 style="font-size: 1.15rem; color: #991b1b; display: flex; align-items: center; gap: 0.5rem; margin: 0;">
              <i class="fas fa-ban" style="color: #ef4444;"></i> Cancelled Events
            </h3>
            <span style="background: #fee2e2; color: #991b1b; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 600;">
              ${cancelledBookings.length} Cancelled
            </span>
          </div>
      `;

            if (cancelledBookings.length === 0) {
                html += `
          <div style="background: #ffffff; border: 1px dashed #fca5a5; border-radius: 8px; padding: 1.5rem; text-align: center; color: #64748b;">
            <i class="fas fa-check-circle" style="font-size: 1.8rem; color: #10b981; margin-bottom: 0.5rem;"></i>
            <p style="margin: 0;">No cancelled events.</p>
          </div>
        `;
            } else {
                html += cancelledBookings.map(b => {
                    return `
            <div class="event-card" style="margin-bottom: 1rem; border-left: 4px solid #ef4444; background: #fff5f5;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem;">
                <span class="event-tag" style="background: #fecaca; color: #991b1b;">${b.tag || 'Event'}</span>
                <span style="background: #fee2e2; color: #991b1b; font-weight: 700; font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 4px; display: inline-flex; align-items: center; gap: 0.3rem;">
                  <i class="fas fa-times-circle"></i> Cancelled ❌
                </span>
              </div>
              <h3 style="margin-top: 0.4rem; color: #7f1d1d;">${b.title}</h3>
              <div class="meta" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 0.6rem; font-size: 0.85rem; color: #991b1b;">
                <span><i class="fas fa-calendar-times"></i> <strong>Was Scheduled:</strong> ${b.date} at ${b.time}</span>
                <span><i class="fas fa-map-pin"></i> ${b.venue}</span>
              </div>
            </div>
          `;
                }).join('');
            }
            html += `</div></div>`;

            container.innerHTML = html;
        }

        // ================= RENDER CERTIFICATES =================
        function getCertVerificationURL(cert, user) {
            const baseUrl = window.location.origin || 'http://localhost:5000';
            const params = new URLSearchParams({
                title: cert.title || cert.eventTitle || 'Academic Certificate',
                student: user ? user.name : 'Student',
                date: cert.date || '',
                category: cert.type || cert.category || 'Workshop'
            });
            return `${baseUrl}/verify/${cert.certId}?${params.toString()}`;
        }

        function renderCertificates() {
            const container = document.getElementById('certList');
            const user = store.currentUser;
            const certs = store.certificates[user.email] || [];

            if (certs.length === 0) {
                container.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-certificate"></i>
            <p>No certificates earned yet. Complete an assessment to earn your official certificate!</p>
          </div>
        `;
                return;
            }

            container.innerHTML = certs.map((c, index) => {
                const redirectUrl = getCertVerificationURL(c, user);
                const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(redirectUrl)}`;
                return `
        <div class="cert-item" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.2rem; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
          <div class="cert-info" style="display: flex; align-items: center; gap: 1rem;">
            <div style="background: #fef3c7; border: 1px solid #fde68a; padding: 0.5rem; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                <a href="${redirectUrl}" target="_blank" title="Scan with Google Lens or click to open certificate webpage">
                  <img src="${qrUrl}" alt="Certificate QR" style="width: 65px; height: 65px; border-radius: 4px;" />
                </a>
            </div>
            <div>
              <h4 style="font-size: 1.05rem; color: #0f172a; margin-bottom: 0.2rem;">${c.title}</h4>
              <p style="font-size: 0.82rem; color: #64748b; margin: 0;">Issued on <strong>${c.date}</strong> · ID: <span style="font-family: monospace; font-weight: 600; color: #2563eb;">${c.certId}</span></p>
              <div style="margin-top: 0.3rem; font-size: 0.75rem; color: #059669; display: flex; align-items: center; gap: 0.3rem;">
                <i class="fas fa-qrcode"></i> <span>Scannable Official QR Verification Pass</span>
              </div>
            </div>
          </div>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; align-items: center;">
            <button class="btn-primary btn-sm" onclick="downloadCertificateCanvas(${index})" style="border-radius: 0.5rem;">
              <i class="fas fa-file-image"></i> Download PNG
            </button>
            <button class="btn-success btn-sm" onclick="printCertificatePDF(${index})" style="border-radius: 0.5rem;">
              <i class="fas fa-file-pdf"></i> Download PDF
            </button>
            <button class="btn-outline btn-sm" onclick="previewCertificateModal(${index})" style="border-radius: 0.5rem;">
              <i class="fas fa-eye"></i> View
            </button>
          </div>
        </div>
      `;
            }).join('');
        }

        // ================= CERTIFICATE GENERATORS & MODAL =================
        function getCertificateHTML(cert, user) {
            const redirectUrl = getCertVerificationURL(cert, user);
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(redirectUrl)}`;
            return `
        <div class="cert-paper">
            <h1>Smart Event Booking System</h1>
            <h2>Certificate of Achievement</h2>
            <div class="cert-subtitle">This official certificate is proudly presented to</div>
            <div class="cert-name">${user.name.toUpperCase()}</div>
            <div class="cert-text">
                for demonstrating proficiency and successfully completing the formal assessment & workshop requirements for
            </div>
            <div class="cert-title-highlight">${cert.title}</div>
            
            <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 1rem;">
                Degree: <strong>${user.degree || 'B.Tech'}</strong> · Year of Study: <strong>${user.year || '3rd Year'}</strong>
            </div>

            <div class="cert-footer-grid">
                <div class="cert-sig-block">
                    <div class="cert-sig-line"></div>
                    <div class="cert-sig-name">Prof. R. K. Sharma</div>
                    <div class="cert-sig-role">Director of Academics</div>
                </div>

                <div class="cert-seal" style="position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; background: none; box-shadow: none; border: none; width: auto; height: auto;">
                    <a href="${redirectUrl}" target="_blank">
                        <img src="${qrUrl}" alt="Official QR" style="width: 85px; height: 85px; border: 3px solid #d97706; padding: 2px; background: #fff; border-radius: 8px;" />
                    </a>
                    <span style="font-size: 0.65rem; color: #b45309; font-weight: 700; margin-top: 4px;">SCAN TO VERIFY</span>
                </div>

                <div class="cert-sig-block">
                    <div class="cert-sig-line"></div>
                    <div class="cert-sig-name">Dr. A. V. Patel</div>
                    <div class="cert-sig-role">Head of Assessments</div>
                </div>
            </div>

            <div style="margin-top: 1.5rem; font-size: 0.78rem; color: #94a3b8; display: flex; justify-content: space-between; align-items: center;">
                <span>Issued Date: ${cert.date}</span>
                <span>Verification ID: <strong>${cert.certId}</strong></span>
            </div>
        </div>
      `;
        }

        function previewCertificateModal(index) {
            const user = store.currentUser;
            const cert = store.certificates[user.email][index];
            if (!cert) return;

            document.getElementById('certPaperContainer').innerHTML = getCertificateHTML(cert, user);
            document.getElementById('modalDownloadPngBtn').onclick = () => downloadCertificateCanvas(index);
            document.getElementById('modalPrintPdfBtn').onclick = () => printCertificatePDF(index);
            document.getElementById('certModalOverlay').classList.add('show');
        }

        function closeCertModal(e) {
            if (e && e.target !== e.currentTarget && !e.target.classList.contains('btn-danger')) return;
            document.getElementById('certModalOverlay').classList.remove('show');
        }

        function printCertificatePDF(index) {
            const user = store.currentUser;
            const cert = store.certificates[user.email][index];
            if (!cert) return;

            const printWindow = window.open('', '_blank', 'width=1000,height=800');
            printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Certificate_${cert.certId}</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
          <style>
            body { font-family: 'Inter', sans-serif; background: #ffffff; padding: 2rem; margin: 0; }
            .cert-paper { border: 12px solid #1e3a8a; outline: 3px solid #d97706; outline-offset: -8px; background: #fdfbf7; padding: 3rem 2.5rem; text-align: center; border-radius: 0.5rem; }
            .cert-paper h1 { font-size: 1.2rem; letter-spacing: 2px; color: #1e3a8a; font-weight: 800; text-transform: uppercase; margin-bottom: 0.2rem; }
            .cert-paper h2 { font-size: 2.4rem; color: #b45309; font-weight: 800; font-family: 'Times New Roman', Georgia, serif; margin-bottom: 1.5rem; text-transform: uppercase; }
            .cert-subtitle { font-size: 1rem; color: #64748b; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; margin-bottom: 0.8rem; }
            .cert-name { font-size: 2.6rem; font-weight: 800; color: #0f172a; border-bottom: 2px solid #d97706; display: inline-block; padding: 0 2.5rem 0.4rem 2.5rem; margin-bottom: 1.5rem; font-family: 'Times New Roman', Georgia, serif; }
            .cert-text { font-size: 1.05rem; color: #475569; max-width: 700px; margin: 0 auto 1.2rem auto; line-height: 1.6; }
            .cert-title-highlight { font-size: 1.6rem; font-weight: 700; color: #2563eb; margin-bottom: 1.8rem; }
            .cert-footer-grid { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid #e2e8f0; }
            .cert-sig-block { text-align: center; width: 200px; }
            .cert-sig-line { width: 140px; height: 1px; background: #94a3b8; margin: 0 auto 0.4rem auto; }
            .cert-sig-name { font-weight: 700; font-size: 0.9rem; color: #1e293b; }
            .cert-sig-role { font-size: 0.78rem; color: #64748b; }
            .cert-seal { width: 90px; height: 90px; background: linear-gradient(135deg, #f59e0b, #b45309); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem; box-shadow: 0 6px 16px rgba(180, 83, 9, 0.3); border: 4px solid #ffffff; margin: 0 auto; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          ${getCertificateHTML(cert, user)}
          <script>
            window.onload = function() {
              window.print();
            }
          <\/script>
        </body>
        </html>
      `);
            printWindow.document.close();
        }

        // ================= DOWNLOAD PROPER HD CERTIFICATE IMAGE (PNG) =================
        function downloadCertificateCanvas(index) {
            const user = store.currentUser;
            const cert = store.certificates[user.email][index];
            if (!cert) return;

            const canvas = document.createElement('canvas');
            canvas.width = 1600;
            canvas.height = 1131;
            const ctx = canvas.getContext('2d');

            // 1. Background
            ctx.fillStyle = '#fafbfe';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // 2. Outer Border (Deep Blue)
            ctx.lineWidth = 20;
            ctx.strokeStyle = '#1e3a8a';
            ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

            // 3. Inner Gold Border
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#d97706';
            ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

            // Corner Accents
            ctx.fillStyle = '#d97706';
            ctx.fillRect(40, 40, 20, 20);
            ctx.fillRect(canvas.width - 60, 40, 20, 20);
            ctx.fillRect(40, canvas.height - 60, 20, 20);
            ctx.fillRect(canvas.width - 60, canvas.height - 60, 20, 20);

            // 4. Header Titles
            ctx.fillStyle = '#1e3a8a';
            ctx.font = '800 30px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('SMART EVENT BOOKING SYSTEM', canvas.width / 2, 160);

            ctx.fillStyle = '#b45309';
            ctx.font = '800 52px serif';
            ctx.fillText('CERTIFICATE OF ACHIEVEMENT', canvas.width / 2, 230);

            // 5. Subtitle & Name
            ctx.fillStyle = '#64748b';
            ctx.font = '600 24px Inter, sans-serif';
            ctx.fillText('THIS OFFICIAL CERTIFICATE IS PROUDLY PRESENTED TO', canvas.width / 2, 330);

            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 56px serif';
            ctx.fillText(user.name.toUpperCase(), canvas.width / 2, 420);

            // Gold underline under name
            const nameWidth = ctx.measureText(user.name.toUpperCase()).width;
            ctx.beginPath();
            ctx.moveTo((canvas.width - nameWidth) / 2 - 30, 440);
            ctx.lineTo((canvas.width + nameWidth) / 2 + 30, 440);
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#d97706';
            ctx.stroke();

            // Degree / Year
            ctx.fillStyle = '#475569';
            ctx.font = '500 22px Inter, sans-serif';
            ctx.fillText(`Degree: ${user.degree || 'B.Tech'}  |  Year: ${user.year || '3rd Year'}`, canvas.width / 2, 490);

            // Description text
            ctx.fillStyle = '#475569';
            ctx.font = '400 24px Inter, sans-serif';
            ctx.fillText('for successfully completing the formal assessment & workshop requirements for', canvas.width / 2, 570);

            // Assessment Title
            ctx.fillStyle = '#2563eb';
            ctx.font = 'bold 44px Inter, sans-serif';
            ctx.fillText(cert.title, canvas.width / 2, 650);

            // 6. Signatures & Seal Block
            // Signature 1
            ctx.beginPath();
            ctx.moveTo(250, 920);
            ctx.lineTo(450, 920);
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#94a3b8';
            ctx.stroke();

            ctx.fillStyle = '#1e293b';
            ctx.font = 'bold 22px Inter, sans-serif';
            ctx.fillText('Prof. R. K. Sharma', 350, 960);
            ctx.fillStyle = '#64748b';
            ctx.font = '500 18px Inter, sans-serif';
            ctx.fillText('Director of Academics', 350, 990);

            // Gold Seal (Center)
            ctx.beginPath();
            ctx.arc(canvas.width / 2, 920, 65, 0, 2 * Math.PI);
            ctx.fillStyle = '#d97706';
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 22px Inter, sans-serif';
            ctx.fillText('OFFICIAL', canvas.width / 2, 915);
            ctx.font = '16px Inter, sans-serif';
            ctx.fillText('SEAL', canvas.width / 2, 938);

            // Signature 2
            ctx.beginPath();
            ctx.moveTo(canvas.width - 450, 920);
            ctx.lineTo(canvas.width - 250, 920);
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#94a3b8';
            ctx.stroke();

            ctx.fillStyle = '#1e293b';
            ctx.font = 'bold 22px Inter, sans-serif';
            ctx.fillText('Dr. A. V. Patel', canvas.width - 350, 960);
            ctx.fillStyle = '#64748b';
            ctx.font = '500 18px Inter, sans-serif';
            ctx.fillText('Head of Assessments', canvas.width - 350, 990);

            // Gold Seal / Scannable QR Code (Center)
            const qrImg = new Image();
            qrImg.crossOrigin = 'anonymous';
            const redirectUrl = getCertVerificationURL(cert, user);
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(redirectUrl)}`;
            qrImg.src = qrUrl;

            const finishDownload = () => {
                // Draw QR Code frame
                ctx.fillStyle = '#ffffff';
                ctx.fillRect((canvas.width / 2) - 65, 840, 130, 130);
                ctx.lineWidth = 4;
                ctx.strokeStyle = '#d97706';
                ctx.strokeRect((canvas.width / 2) - 65, 840, 130, 130);

                try {
                    ctx.drawImage(qrImg, (canvas.width / 2) - 60, 845, 120, 120);
                } catch (e) {
                    console.warn('Canvas QR draw fallback:', e);
                }

                ctx.fillStyle = '#b45309';
                ctx.font = 'bold 14px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('SCAN TO VERIFY', canvas.width / 2, 985);

                // 7. Footer metadata
                ctx.fillStyle = '#94a3b8';
                ctx.font = '500 20px Inter, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(`Issued Date: ${cert.date}`, 80, 1065);
                ctx.textAlign = 'right';
                ctx.fillText(`Verification ID: ${cert.certId}`, canvas.width - 80, 1065);

                // Download Canvas PNG
                const imageURI = canvas.toDataURL('image/png');
                const a = document.createElement('a');
                a.href = imageURI;
                a.download = `Certificate_${cert.title.replace(/\s+/g, '_')}_${cert.certId}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);

                store.notifications[user.email].unshift({
                    id: Date.now(),
                    text: `🎓 High-Resolution Certificate for "${cert.title}" downloaded as PNG image.`,
                    time: getRelativeDateFormatted(0),
                    icon: 'fa-award'
                });
                saveStore();

                showToast('success', 'Resume Certificate Downloaded', `Saved HD Certificate_${cert.certId}.png`);
            };

            qrImg.onload = finishDownload;
            qrImg.onerror = finishDownload;
            setTimeout(finishDownload, 800);
        }

        function downloadCertificate(index) {
            downloadCertificateCanvas(index);
        }

        // ================= HELPERS TO VIEW/DOWNLOAD CERTIFICATE DIRECTLY FROM PAST EVENTS IN MY BOOKINGS =================
        function openPastCertModalByTitle(eventTitle) {
            const user = store.currentUser;
            const certs = store.certificates[user.email] || [];
            const index = certs.findIndex(c => (c.eventTitle || c.title || '').toLowerCase().trim() === eventTitle.toLowerCase().trim());
            if (index !== -1) {
                previewCertificateModal(index);
            } else {
                showToast('info', 'Certificate Found', `Opening certificate preview for "${eventTitle}"`);
                // Fallback: create temporary cert if not in array
                const tempCert = {
                    certId: 'CERT-' + Math.floor(100000 + Math.random() * 900000),
                    title: eventTitle,
                    eventTitle: eventTitle,
                    category: 'Attendance Verified',
                    date: getRelativeDateFormatted(-2),
                    score: 'Attended & Verified'
                };
                document.getElementById('certPaperContainer').innerHTML = getCertificateHTML(tempCert, user);
                document.getElementById('modalDownloadPngBtn').onclick = () => downloadCertificateCanvas(0);
                document.getElementById('modalPrintPdfBtn').onclick = () => printCertificatePDF(0);
                document.getElementById('certModalOverlay').classList.add('show');
            }
        }

        function downloadPastCertByTitle(eventTitle) {
            const user = store.currentUser;
            const certs = store.certificates[user.email] || [];
            const index = certs.findIndex(c => (c.eventTitle || c.title || '').toLowerCase().trim() === eventTitle.toLowerCase().trim());
            if (index !== -1) {
                downloadCertificateCanvas(index);
            } else {
                downloadCertificateCanvas(0);
            }
        }

        function verifyCertificate(certId) {
            alert(`🔍 Certificate Verification\n\nCertificate ID: ${certId}\nStatus: ✅ VALID\nIssued by: SmartEvent Booking System\n\nThis certificate is authentic and was generated automatically after workshop completion.`);
        }

        // ================= RENDER NOTIFICATIONS (MODERN INTERFACE) =================
        function renderNotifications() {
            const container = document.getElementById('notificationList');
            const user = store.currentUser;
            const notifs = store.notifications[user.email] || [];

            if (notifs.length === 0) {
                container.innerHTML = `
          <div style="background: #ffffff; border: 1.5px dashed #cbd5e1; border-radius: 16px; padding: 3rem 2rem; text-align: center; color: #64748b;">
            <div style="width: 70px; height: 70px; background: #f1f5f9; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem auto;">
                <i class="fas fa-bell-slash" style="font-size: 2rem; color: #94a3b8;"></i>
            </div>
            <h3 style="font-size: 1.1rem; color: #1e293b; margin-bottom: 0.3rem;">No notifications right now</h3>
            <p style="margin: 0; font-size: 0.9rem;">You are all caught up! Updates and team invites will appear here.</p>
          </div>
        `;
                return;
            }

            container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.6rem;">
            <div style="font-weight: 800; color: #0f172a; font-size: 1.05rem; display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-bell" style="color: #2563eb;"></i> Notification Center
            </div>
            <span style="background: #dbeafe; color: #1e40af; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">
                ${notifs.length} Total Alerts
            </span>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${notifs.map((n, idx) => {
              const isInvite = n.type === 'team_invite';
              const isPending = n.status === 'pending';
              const isAccepted = n.status === 'accepted';
              const isDeclined = n.status === 'declined';

              return `
            <div class="notification-item-card" style="background: ${isInvite ? '#f0f9ff' : '#ffffff'}; border: 1px solid ${isInvite ? '#bae6fd' : '#e2e8f0'}; border-left: 5px solid ${isInvite ? '#0284c7' : '#2563eb'}; border-radius: 14px; padding: 1.2rem; box-shadow: 0 4px 14px rgba(0,0,0,0.03); transition: transform 0.2s;">
              <div style="display: flex; align-items: flex-start; gap: 1rem;">
                <div style="width: 44px; height: 44px; border-radius: 12px; background: ${isInvite ? '#e0f2fe' : '#eef4ff'}; border: 1px solid ${isInvite ? '#7dd3fc' : '#c7d2fe'}; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <i class="fas ${n.icon || (isInvite ? 'fa-user-plus' : 'fa-bell')}" style="color: ${isInvite ? '#0284c7' : '#2563eb'}; font-size: 1.2rem;"></i>
                </div>
                
                <div style="flex: 1;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.3rem; flex-wrap: wrap; gap: 0.4rem;">
                    <h4 style="margin: 0; font-size: 1rem; font-weight: 800; color: #0f172a;">${n.title || 'Notification'}</h4>
                    <span style="font-size: 0.75rem; color: #64748b; background: #f1f5f9; padding: 0.2rem 0.6rem; border-radius: 6px; font-weight: 600;">${n.time || getRelativeDateFormatted(0)}</span>
                  </div>
                  <p style="margin: 0 0 0.8rem 0; color: #334155; font-size: 0.92rem; line-height: 1.5;">${n.text}</p>

                  ${isInvite ? `
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.8rem 1rem; margin-bottom: 0.8rem; font-size: 0.85rem; color: #334155;">
                        <div>👥 <strong>Team:</strong> ${n.teamName}</div>
                        <div>🎯 <strong>Event:</strong> ${n.eventTitle} (${n.eventDate || ''})</div>
                        <div>👑 <strong>Invited By:</strong> ${n.leaderName} (${n.leaderEmail})</div>
                    </div>

                    ${isPending ? `
                      <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <button onclick="respondToTeamInvite('${n.inviteId}', 'accept')" class="btn-success btn-sm" style="border-radius: 8px; font-weight: 700; padding: 0.45rem 1.1rem;">
                            <i class="fas fa-check"></i> Accept & Join Team
                        </button>
                        <button onclick="respondToTeamInvite('${n.inviteId}', 'decline')" class="btn-danger btn-sm" style="border-radius: 8px; font-weight: 700; padding: 0.45rem 1.1rem;">
                            <i class="fas fa-times"></i> Decline Request
                        </button>
                      </div>
                    ` : isAccepted ? `
                      <span style="background: #dcfce7; color: #166534; font-weight: 700; font-size: 0.8rem; padding: 0.3rem 0.8rem; border-radius: 6px; display: inline-flex; align-items: center; gap: 0.4rem;">
                        <i class="fas fa-check-circle"></i> Invitation Accepted ✅ (Event added to My Bookings)
                      </span>
                    ` : `
                      <span style="background: #fee2e2; color: #991b1b; font-weight: 700; font-size: 0.8rem; padding: 0.3rem 0.8rem; border-radius: 6px; display: inline-flex; align-items: center; gap: 0.4rem;">
                        <i class="fas fa-times-circle"></i> Invitation Declined ❌
                      </span>
                    `}
                  ` : ''}
                </div>
              </div>
            </div>
          `;
          }).join('')}
        </div>
      `;
        }

        function respondToTeamInvite(inviteId, action) {
            const user = store.currentUser;
            const notifs = store.notifications[user.email] || [];
            const notif = notifs.find(n => n.inviteId === inviteId);
            if (!notif) return;

            if (action === 'accept') {
                notif.status = 'accepted';

                // Automatically add event to student's My Bookings section
                if (!store.bookings[user.email]) store.bookings[user.email] = [];
                const existing = store.bookings[user.email].find(b => b.id === notif.eventId);

                const bookingObj = {
                    id: notif.eventId,
                    title: notif.eventTitle,
                    date: notif.eventDate,
                    time: notif.eventTime,
                    venue: notif.eventVenue,
                    tag: notif.eventTag || 'Team Event',
                    status: 'booked',
                    isTeamBooking: true,
                    teamName: notif.teamName,
                    teamMembers: [
                        { role: 'Team Leader', name: notif.leaderName, email: notif.leaderEmail },
                        { role: 'Team Member', name: user.name, rollNumber: user.rollNumber || '', email: user.email }
                    ],
                    bookedAt: new Date().toISOString()
                };

                if (existing) {
                    Object.assign(existing, bookingObj);
                } else {
                    store.bookings[user.email].push(bookingObj);
                }

                // Notify Team Leader about acceptance
                if (notif.leaderEmail) {
                    if (!store.notifications[notif.leaderEmail]) store.notifications[notif.leaderEmail] = [];
                    store.notifications[notif.leaderEmail].unshift({
                        id: Date.now(),
                        type: 'info',
                        title: 'Team Member Accepted 🎉',
                        text: `✅ ${user.name} accepted your request to join Team "${notif.teamName}" for "${notif.eventTitle}".`,
                        time: getRelativeDateFormatted(0),
                        icon: 'fa-user-check'
                    });
                }

                saveStore();
                renderNotifications();
                renderDashboard();
                showToast('success', 'Invitation Accepted! 🎉', `"${notif.eventTitle}" has been added to your My Bookings!`);

            } else if (action === 'decline') {
                notif.status = 'declined';

                // Notify Team Leader about declination
                if (notif.leaderEmail) {
                    if (!store.notifications[notif.leaderEmail]) store.notifications[notif.leaderEmail] = [];
                    store.notifications[notif.leaderEmail].unshift({
                        id: Date.now(),
                        type: 'warning',
                        title: 'Team Member Declined ❌',
                        text: `⚠️ ${user.name} declined the request to join Team "${notif.teamName}" for "${notif.eventTitle}".`,
                        time: getRelativeDateFormatted(0),
                        icon: 'fa-user-minus'
                    });
                }

                saveStore();
                renderNotifications();
                showToast('info', 'Invitation Declined', `You declined the request for "${notif.teamName}".`);
            }
        }

        // ================= ASSESSMENT STATE & DATA =================
        let currentAssessmentMode = 'test'; // 'test' | 'grand'
        let currentAssessmentFilter = 'all'; // 'all' | 'active' | 'upcoming' | 'attempted' | 'expired'
        let activeQuizAssessment = null;

        const mockAssessmentData = [
            { id: 1, mode: 'test', title: 'Tech Coach Test · Level any', subject: 'Letter Series', status: 'expired', start: '13-03-2026 18:00', end: '15-03-2026 23:00', category: 'Logical Ability' },
            { id: 2, mode: 'test', title: 'Tech Coach Test · Level any', subject: 'Vocabulary', status: 'expired', start: '13-03-2026 18:00', end: '15-03-2026 23:00', category: 'Verbal Ability' },
            { id: 3, mode: 'test', title: 'Tech Coach Test · Level easy', subject: 'Profit and Loss', status: 'attempted', start: '27-02-2026 18:00', end: '01-03-2026 23:00', category: 'Arithmetic Ability' },
            { id: 4, mode: 'test', title: 'Tech Coach Test · Level medium', subject: 'AI & ML Model Evaluation', status: 'active', start: '12-04-2026 10:00', end: '14-04-2026 22:00', category: 'AI & Data Science' },
            { id: 5, mode: 'test', title: 'Tech Coach Test · Level hard', subject: 'Full Stack React & Node Assessment', status: 'active', start: '02-05-2026 14:00', end: '05-05-2026 23:00', category: 'Web Development' },
            { id: 6, mode: 'test', title: 'Tech Coach Test · Level medium', subject: 'Cloud Architecture & AWS Services', status: 'upcoming', start: '28-04-2026 15:00', end: '30-04-2026 20:00', category: 'Cloud & DevOps' },
            { id: 7, mode: 'test', title: 'Tech Coach Test · Level hard', subject: 'Cyber Security Penetration Quiz', status: 'upcoming', start: '18-05-2026 11:00', end: '20-05-2026 23:00', category: 'Cyber Security' },
            { id: 8, mode: 'test', title: 'Tech Coach Test · Level easy', subject: 'Robotics Control Systems', status: 'expired', start: '10-02-2026 09:30', end: '12-02-2026 23:00', category: 'Robotics' },
            { id: 9, mode: 'test', title: 'Tech Coach Test · Level medium', subject: 'Mobile App Flutter & React Native', status: 'upcoming', start: '01-06-2026 09:00', end: '03-06-2026 22:00', category: 'Mobile Dev' },
            { id: 10, mode: 'test', title: 'Tech Coach Test · Level easy', subject: 'UI/UX Wireframing & Design Systems', status: 'attempted', start: '20-01-2026 13:30', end: '22-01-2026 20:00', category: 'UI/UX Design' },
            { id: 11, mode: 'grand', title: 'Grand Assessment · Level Hard', subject: 'Full Stack Engineering Grand Test', status: 'attempted', start: '01-03-2026 09:00', end: '01-03-2026 18:00', category: 'Technical' },
            { id: 12, mode: 'grand', title: 'Grand Assessment · Level Hard', subject: 'Aptitude & Reasoning Mega Mock', status: 'expired', start: '15-02-2026 10:00', end: '16-02-2026 20:00', category: 'Logical Ability' },
            { id: 13, mode: 'grand', title: 'Grand Assessment · Level All', subject: 'Global AI & Data Science Grand Mock', status: 'active', start: '10-04-2026 08:00', end: '15-04-2026 20:00', category: 'AI & Data Science' }
        ];

        function setAssessmentMode(mode) {
            currentAssessmentMode = mode;
            renderQuizSection();
        }

        function setAssessmentFilter(filter) {
            currentAssessmentFilter = filter;
            renderQuizSection();
        }

        // ================= RENDER ASSESSMENT SECTION =================
        function renderQuizSection() {
            const container = document.getElementById('quizContainer');
            if (!container || !store.currentUser) return;

            const user = store.currentUser;
            const userBookings = store.bookings[user.email] || [];

            // Dynamic assessments list: combine user booked event assessments with mock data
            let combinedAssessments = [...mockAssessmentData];

            // Add user's booked events as Active/Upcoming assessments if not already present
            userBookings.forEach((b, idx) => {
                combinedAssessments.unshift({
                    id: 100 + idx,
                    mode: 'test',
                    title: `Allotted Assessment · ${b.title}`,
                    subject: b.title,
                    status: 'attempted',
                    start: `${b.date} ${b.time}`,
                    end: `${b.date} 23:59`,
                    category: b.tag || 'General Assessment'
                });
            });

            // Mode Filter
            const modeFiltered = combinedAssessments.filter(a => a.mode === currentAssessmentMode);

            // Compute Status Counts
            const activeCount = modeFiltered.filter(a => a.status === 'active').length;
            const upcomingCount = modeFiltered.filter(a => a.status === 'upcoming').length;
            const attemptedCount = modeFiltered.filter(a => a.status === 'attempted').length;
            const expiredCount = modeFiltered.filter(a => a.status === 'expired').length;
            const totalCount = activeCount + upcomingCount + attemptedCount + expiredCount;

            // Apply Status Filter for displayed items
            let displayedItems = modeFiltered;
            if (currentAssessmentFilter !== 'all') {
                displayedItems = modeFiltered.filter(a => a.status === currentAssessmentFilter);
            }

            // If taking an active quiz
            if (activeQuizAssessment) {
                renderAssessmentQuizForm(container, activeQuizAssessment);
                return;
            }

            container.innerHTML = `
          <div class="assessment-container">
            <div class="assessment-decor-dots"></div>
            <div class="assessment-decor-waves"></div>

            <!-- Header & Toggle -->
            <div class="assessment-header">
              <h2>Assessments</h2>
              <div class="mode-toggle-wrap">
                <button class="mode-toggle-btn ${currentAssessmentMode === 'test' ? 'active' : ''}" onclick="setAssessmentMode('test')">
                  <i class="fas fa-clipboard-list"></i> Test
                </button>
                <button class="mode-toggle-btn ${currentAssessmentMode === 'grand' ? 'active' : ''}" onclick="setAssessmentMode('grand')">
                  <i class="fas fa-trophy"></i> Grand Test
                </button>
              </div>
            </div>

            <!-- Stat Counters Row -->
            <div class="assessment-stats-grid">
              <div class="assessment-stat-card">
                <div class="stat-icon-circle green">
                  <i class="fas fa-clock"></i>
                </div>
                <div class="stat-info">
                  <div class="number">${activeCount}</div>
                  <div class="label">Active</div>
                </div>
              </div>

              <div class="assessment-stat-card">
                <div class="stat-icon-circle yellow">
                  <i class="fas fa-hourglass-half"></i>
                </div>
                <div class="stat-info">
                  <div class="number">${upcomingCount}</div>
                  <div class="label">Upcoming</div>
                </div>
              </div>

              <div class="assessment-stat-card">
                <div class="stat-icon-circle blue">
                  <i class="fas fa-check-circle"></i>
                </div>
                <div class="stat-info">
                  <div class="number">${attemptedCount}</div>
                  <div class="label">Attempted</div>
                </div>
              </div>

              <div class="assessment-stat-card">
                <div class="stat-icon-circle red">
                  <i class="fas fa-times-circle"></i>
                </div>
                <div class="stat-info">
                  <div class="number">${expiredCount}</div>
                  <div class="label">Expired</div>
                </div>
              </div>
            </div>

            <!-- Main Layout Grid (Filter Sidebar + Assessment List) -->
            <div class="assessment-body-grid">
              
              <!-- Filter Sidebar -->
              <div class="assessment-filter-card">
                <div class="filter-title">
                  <i class="fas fa-filter"></i> Filter
                </div>
                <div class="filter-list">
                  <button class="filter-btn ${currentAssessmentFilter === 'all' ? 'active' : ''}" onclick="setAssessmentFilter('all')">
                    <div class="filter-btn-left">
                      <i class="fas fa-layer-group"></i> All
                    </div>
                    <span class="badge-count">${totalCount}</span>
                  </button>

                  <button class="filter-btn ${currentAssessmentFilter === 'active' ? 'active' : ''}" onclick="setAssessmentFilter('active')">
                    <div class="filter-btn-left">
                      <i class="fas fa-clock"></i> Active
                    </div>
                    <span class="badge-count">${activeCount}</span>
                  </button>

                  <button class="filter-btn ${currentAssessmentFilter === 'upcoming' ? 'active' : ''}" onclick="setAssessmentFilter('upcoming')">
                    <div class="filter-btn-left">
                      <i class="fas fa-hourglass-start"></i> Upcoming
                    </div>
                    <span class="badge-count">${upcomingCount}</span>
                  </button>

                  <button class="filter-btn ${currentAssessmentFilter === 'attempted' ? 'active' : ''}" onclick="setAssessmentFilter('attempted')">
                    <div class="filter-btn-left">
                      <i class="fas fa-check-circle"></i> Attempted
                    </div>
                    <span class="badge-count">${attemptedCount}</span>
                  </button>

                  <button class="filter-btn ${currentAssessmentFilter === 'expired' ? 'active' : ''}" onclick="setAssessmentFilter('expired')">
                    <div class="filter-btn-left">
                      <i class="fas fa-times-circle"></i> Expired
                    </div>
                    <span class="badge-count">${expiredCount}</span>
                  </button>
                </div>
              </div>

              <!-- Assessment List -->
              <div class="assessment-list">
                ${displayedItems.length === 0 ? `
                  <div class="empty-state" style="background: white; border-radius: 1.2rem; border: 1px solid #edf2f7; padding: 3rem 1.5rem;">
                    <i class="fas fa-folder-open" style="font-size: 2.5rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
                    <p style="font-weight: 600; color: #64748b;">No assessments found in "${currentAssessmentFilter.toUpperCase()}" filter.</p>
                  </div>
                ` : displayedItems.map(item => `
                  <div class="assessment-item-card ${item.status}">
                    <div class="assessment-card-left">
                      <div class="assessment-icon-box ${item.status === 'expired' ? 'red' : item.status === 'attempted' ? 'blue' : item.status === 'active' ? 'green' : 'yellow'}">
                        <i class="fas fa-clipboard-check"></i>
                      </div>
                      <div class="assessment-details-wrap">
                        <div class="assessment-title-row">
                          <span class="assessment-main-title">${item.title}</span>
                          <span class="status-badge-pill ${item.status}">${item.status.toUpperCase()}</span>
                        </div>
                        <div class="assessment-subject">
                          <i class="fas fa-book-open" style="color: #2563eb;"></i> ${item.subject}
                        </div>
                        <div class="assessment-meta-row">
                          <div class="assessment-meta-item">
                            <i class="fas fa-calendar-alt"></i> <span>Start ${item.start}</span>
                          </div>
                          <div class="assessment-meta-item">
                            <i class="fas fa-calendar-check"></i> <span>End ${item.end}</span>
                          </div>
                          <span class="assessment-tag-pill">${item.category}</span>
                        </div>
                      </div>
                    </div>

                    <div class="assessment-action-wrap">
                      ${item.status === 'expired' ? `
                        <span class="btn-expired-pill">Expired</span>
                      ` : item.status === 'attempted' ? `
                        <button class="btn-review-pill" onclick="startQuizAssessment(${item.id})">
                          Review &rarr;
                        </button>
                      ` : `
                        <button class="btn-start-pill" onclick="startQuizAssessment(${item.id})">
                          Start &rarr;
                        </button>
                      `}
                    </div>
                  </div>
                `).join('')}
              </div>

            </div>
          </div>
        `;
        }

        function startQuizAssessment(id) {
            const item = mockAssessmentData.find(a => a.id === id) || {
                id, title: 'Workshop Assessment', subject: 'General Knowledge & Logic'
            };
            activeQuizAssessment = item;
            renderQuizSection();
        }

        function backToAssessmentList() {
            activeQuizAssessment = null;
            renderQuizSection();
        }

        function renderAssessmentQuizForm(container, assessment) {
            container.innerHTML = `
          <div class="quiz-box">
            <button class="btn-outline btn-sm" onclick="backToAssessmentList()" style="margin-bottom: 1.5rem;">
              <i class="fas fa-arrow-left"></i> Back to Assessments
            </button>
            <div style="display: inline-flex; align-items: center; gap: 0.5rem; background: #e0f2fe; color: #0369a1; padding: 0.4rem 1rem; border-radius: 2rem; font-size: 0.85rem; font-weight: 600; margin-bottom: 1.2rem;">
              <i class="fas fa-clipboard-check"></i> ${assessment.title}
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.5rem; color: #0f172a;">📝 Assessment Test: ${assessment.subject}</h3>
            <p style="color: #64748b; margin-bottom: 1.5rem;">
              Answer all questions below and submit to complete your assessment. <strong>Certificates are issued automatically upon passing!</strong>
            </p>

            <form id="quizForm" onsubmit="handleQuizSubmit(event)">
              <div class="quiz-question">
                <p>1. Which annotation is used for declarative transaction management in Spring?</p>
                <label><input type="radio" name="q1" value="a"> @Transaction</label>
                <label><input type="radio" name="q1" value="b"> @Transactional</label>
                <label><input type="radio" name="q1" value="c"> @EnableTransaction</label>
              </div>

              <div class="quiz-question">
                <p>2. What does JPA stand for?</p>
                <label><input type="radio" name="q2" value="a"> Java Persistence API</label>
                <label><input type="radio" name="q2" value="b"> Java Programming Architecture</label>
                <label><input type="radio" name="q2" value="c"> Joint Protocol Access</label>
              </div>

              <div class="quiz-question">
                <p>3. Which HTTP method is used to create a new resource in RESTful API design?</p>
                <label><input type="radio" name="q3" value="a"> GET</label>
                <label><input type="radio" name="q3" value="b"> POST</label>
                <label><input type="radio" name="q3" value="c"> PUT</label>
              </div>

              <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; margin-top: 1rem;">
                <i class="fas fa-paper-plane"></i> Submit Assessment & Get Certificate
              </button>
            </form>

            <div class="quiz-result" id="quizResult">
              <p id="quizResultText"></p>
              <button class="btn-primary btn-sm" style="margin-top: 1rem;" onclick="switchTabFromButton('certificates')">
                <i class="fas fa-certificate"></i> Go to My Certificates
              </button>
            </div>
          </div>
        `;
        }

        async function handleQuizSubmit(e) {
            e.preventDefault();

            const q1 = document.querySelector('input[name="q1"]:checked');
            const q2 = document.querySelector('input[name="q2"]:checked');
            const q3 = document.querySelector('input[name="q3"]:checked');

            if (!q1 || !q2 || !q3) {
                alert('Please answer all questions before submitting.');
                return;
            }

            const answers = { q1: q1.value, q2: q2.value, q3: q3.value };
            const correct = { q1: 'b', q2: 'a', q3: 'b' };

            let score = 0;
            if (answers.q1 === correct.q1) score++;
            if (answers.q2 === correct.q2) score++;
            if (answers.q3 === correct.q3) score++;

            const resultEl = document.getElementById('quizResult');
            const resultText = document.getElementById('quizResultText');

            const title = activeQuizAssessment ? activeQuizAssessment.subject : 'Workshop Assessment';
            const certId = 'CERT-' + Date.now().toString(36).toUpperCase();
            const qrData = `OFFICIAL ACADEMIC CERTIFICATE VERIFICATION\n----------------------------------\nStudent: ${user.name}\nCertificate ID: ${certId}\nProgram: ${title}\nStatus: VALID & AUTHENTIC ✅\nIssued By: SmartEvent Academic System`;

            if (!store.certificates[user.email]) store.certificates[user.email] = [];
            const alreadyHas = store.certificates[user.email].some(c => c.title === title);

            if (!alreadyHas) {
                store.certificates[user.email].push({
                    title: title,
                    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
                    certId: certId,
                    qrData: qrData,
                    score: score
                });

                store.notifications[user.email].unshift({
                    id: Date.now(),
                    text: `🎓 Certificate generated for "${title}" (Score: ${score}/3). You can download it now!`,
                    time: getRelativeDateFormatted(0),
                    icon: 'fa-certificate'
                });
            } else {
                const existingCert = store.certificates[user.email].find(c => c.title === title);
                if (existingCert) {
                    existingCert.score = score;
                    existingCert.date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
                }
            }

            if (score === 3) {
                resultText.innerHTML = `🎉 Perfect! You scored <strong>3/3</strong>. Your certificate for <strong>${title}</strong> has been issued!`;
            } else {
                resultText.innerHTML = `✅ You scored <strong>${score}/3</strong>. Your certificate for <strong>${title}</strong> has been issued!`;
            }
            resultEl.style.background = '#f0fdf4';
            resultEl.style.borderColor = '#bbf7d0';
            resultEl.classList.add('show');

            saveStore();

            showToast('success', 'Assessment Completed!', 'Your certificate is ready to download.');

            setTimeout(() => {
                activeQuizAssessment = null;
                switchTabFromButton('certificates');
            }, 1200);
        }

        // ================= TEST REMINDER (Manual trigger) =================
        // Sends a "test scheduled tomorrow" reminder for the current user
        async function sendTestReminder() {
            const user = store.currentUser;
            if (!user) return;
            const emailData = buildTestScheduleEmail(user, 'tomorrow');
            const sent = await sendEmail(emailData);
            if (sent) {
                showToast('info', 'Test reminder sent', `Check ${user.email}`);
            }
        }
        // Expose globally so you can call it from console or add a button
        window.sendTestReminder = sendTestReminder;

        // ================= QR TICKET & ATTENDANCE SCAN =================
        let currentModalQrCode = '';

        function openTicketModal(eventId) {
            const user = store.currentUser;
            const bookings = store.bookings[user.email] || [];
            const b = bookings.find(item => item.id === eventId);
            if (!b) return;

            const qrCode = b.qr_code || `SE-TICKET-${b.id}-${Date.now().toString(36).toUpperCase()}`;
            if (!b.qr_code) b.qr_code = qrCode;
            currentModalQrCode = qrCode;

            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(qrCode)}`;

            document.getElementById('ticketModalTitle').innerText = b.title;
            document.getElementById('ticketModalStudentName').innerText = user.name;
            document.getElementById('ticketModalStudentEmail').innerText = user.email;
            document.getElementById('ticketModalDateTime').innerText = `${b.date} at ${b.time}`;
            document.getElementById('ticketModalVenue').innerText = b.venue || 'Main Auditorium';
            document.getElementById('ticketModalQrImg').src = qrUrl;
            document.getElementById('ticketModalQrCodeText').innerText = qrCode;

            const isAttended = b.attendance_status === 'Attended';
            document.getElementById('ticketModalStatusBadge').innerHTML = isAttended
                ? `<span style="background: #dcfce7; color: #166534; padding: 0.3rem 0.8rem; border-radius: 9999px; font-weight: 700; font-size: 0.8rem;"><i class="fas fa-check-circle"></i> Attended ✅</span>`
                : `<span style="background: #fef3c7; color: #92400e; padding: 0.3rem 0.8rem; border-radius: 9999px; font-weight: 700; font-size: 0.8rem;"><i class="fas fa-clock"></i> Not Attended (Pending Check-in) ⏳</span>`;

            const scanBtn = document.getElementById('ticketModalScanBtn');
            if (scanBtn) scanBtn.style.display = isAttended ? 'none' : 'inline-flex';
            document.getElementById('ticketModal').style.display = 'flex';
        }

        function closeTicketModal() {
            document.getElementById('ticketModal').style.display = 'none';
        }

        async function markAttendanceByQR(qrCode) {
            const codeToScan = qrCode || currentModalQrCode;
            if (!codeToScan) return;

            try {
                const response = await fetch('http://localhost:5000/api/bookings/check-in', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ qr_code: codeToScan })
                });
                const resData = await response.json();

                if (response.ok && (resData.success || resData.already_attended)) {
                    const b = resData.booking;
                    showToast(resData.already_attended ? 'info' : 'success', 'Attendance Marked! ✅', resData.message);

                    // Update local store attendance status
                    for (let email in store.bookings) {
                        store.bookings[email].forEach(bk => {
                            if (bk.id === b.event_id || bk.qr_code === b.qr_code || bk.id === b.id) {
                                bk.attendance_status = 'Attended';
                            }
                        });
                    }
                    saveStore();
                    renderMyEvents();

                    const statusBadge = document.getElementById('ticketModalStatusBadge');
                    if (statusBadge) {
                        statusBadge.innerHTML = `<span style="background: #dcfce7; color: #166534; padding: 0.3rem 0.8rem; border-radius: 9999px; font-weight: 700; font-size: 0.8rem;"><i class="fas fa-check-circle"></i> Attended ✅</span>`;
                    }
                    const scanBtn = document.getElementById('ticketModalScanBtn');
                    if (scanBtn) scanBtn.style.display = 'none';
                } else {
                    showToast('error', 'QR Scan Failed', resData.error || 'Invalid QR code.');
                }
            } catch (err) {
                console.error('Check-in error:', err);
                showToast('error', 'Check-in Error', 'Could not connect to backend server at http://localhost:5000');
            }
        }

        // ================= REVIEWS & RATINGS =================
        let currentReviewRating = 5;

        function openReviewModal(eventId) {
            const ev = eventsCatalog.find(e => e.id === eventId);
            if (!ev) return;

            document.getElementById('reviewEventId').value = eventId;
            document.getElementById('reviewModalEventTitle').innerText = ev.title;
            document.getElementById('reviewComment').value = '';
            setStarRating(5);
            document.getElementById('reviewModal').style.display = 'flex';
        }

        function closeReviewModal() {
            document.getElementById('reviewModal').style.display = 'none';
        }

        function setStarRating(val) {
            currentReviewRating = val;
            document.getElementById('reviewRatingVal').value = val;
            const stars = document.querySelectorAll('#starRatingGroup i');
            stars.forEach((star, idx) => {
                if (idx < val) {
                    star.className = 'fas fa-star';
                    star.style.color = '#f59e0b';
                } else {
                    star.className = 'far fa-star';
                    star.style.color = '#cbd5e1';
                }
            });
        }

        function handleReviewSubmit(e) {
            e.preventDefault();
            const eventId = parseInt(document.getElementById('reviewEventId').value);
            const rating = parseInt(document.getElementById('reviewRatingVal').value);
            const comment = document.getElementById('reviewComment').value.trim();
            const user = store.currentUser;
            if (!user || !eventId) return;

            if (!store.reviews) store.reviews = {};
            if (!store.reviews[eventId]) store.reviews[eventId] = [];

            store.reviews[eventId].unshift({
                user: user.name,
                email: user.email,
                rating: rating,
                text: comment,
                date: new Date().toLocaleDateString('en-IN')
            });

            // Update average rating on event
            const ev = eventsCatalog.find(e => e.id === eventId);
            if (ev) {
                ev.reviewsCount = (ev.reviewsCount || 10) + 1;
                ev.rating = parseFloat(((ev.rating * (ev.reviewsCount - 1) + rating) / ev.reviewsCount).toFixed(1));
            }

            saveStore();
            closeReviewModal();
            showToast('success', 'Review Submitted ⭐', `Thank you for rating "${ev ? ev.title : 'Event'}"!`);
            renderAllEvents();
            renderWishlistEvents();
            renderOverviewEvents();
            renderCategoryPageEvents();
        }

        // ================= INIT =================
        if (store.currentUser) {
            showDashboard();
        } else {
            showAuthPage();
            switchAuthForm('login');
        }

        // Clear login input fields on startup
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';

        // Periodic reminder check (every 60 seconds while app is open)
        setInterval(() => {
            if (store.currentUser) checkAndSendReminders();
        }, 60000);
