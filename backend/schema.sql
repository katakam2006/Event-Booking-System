-- MySQL Schema for Event & Test Booking System
CREATE DATABASE IF NOT EXISTS smartevent_db;
USE smartevent_db;

-- 1. Create Events Table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date VARCHAR(50) NOT NULL, -- Format: YYYY-MM-DD
    time VARCHAR(50) NOT NULL, -- Format: HH:MM
    location VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    student_name VARCHAR(255) NOT NULL,
    student_email VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'booked', -- 'booked' or 'cancelled'
    qr_code VARCHAR(255),
    attendance_status VARCHAR(50) DEFAULT 'Not Attended', -- 'Not Attended' or 'Attended'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- 3. Initial Seed Data (All Website Catalog Events & Bookings)
INSERT IGNORE INTO events (id, title, description, date, time, location) VALUES
(1, 'AI & ML Workshop', 'Hands-on session on building ML models with Python, PyTorch & Scikit-Learn. (Individual / Team 1)', '2026-10-09', '10:00 AM', 'Lab 204'),
(15, 'Solo Coding Championship 2026', '1-on-1 solo competitive programming contest. Test your speed & algorithms! (Individual / Team 1)', '2026-10-14', '11:00 AM', 'Lab 102'),
(16, 'Tech Talk & Career Seminar', 'Industry experts share insights on AI careers and tech resume building. (Individual / Team 1)', '2026-10-18', '03:30 PM', 'Auditorium B'),
(2, 'Hackathon 2026', '24-hour non-stop hackathon building real-world AI & Web3 applications. (Team size: Up to 4 members)', '2026-10-16', '09:00 AM', 'Main Auditorium'),
(3, 'Web Dev Bootcamp', 'Full-stack development with HTML5, CSS3, JavaScript, React & Node.js. (Pairs/Duo Team of 2 allowed)', '2026-10-22', '02:00 PM', 'Lab 204'),
(4, 'Cultural Fest 2026', 'Annual campus cultural extravaganza with music concerts, dance & drama group performances. (Teams of up to 5 members)', '2026-10-29', '11:00 AM', 'Open Ground'),
(5, 'Cloud Computing Seminar', 'Architecting scalable cloud microservices with AWS, Docker & Kubernetes.', '2026-10-12', '03:00 PM', 'Room 301'),
(6, 'Robotics Challenge', 'Design, program & race autonomous obstacle-avoiding bots. (Trio Team of 3 members)', '2026-10-24', '09:30 AM', 'Lab 204'),
(7, 'Cyber Security Masterclass', 'Ethical hacking, penetration testing & network defense basics. (Teams of 2)', '2026-11-01', '11:00 AM', 'Room 301'),
(8, 'Data Science Summit', 'Keynote talks on Big Data, SQL analytics & predictive modeling.', '2026-11-05', '10:30 AM', 'Main Auditorium'),
(9, 'Mobile App Hackathon', 'Build cross-platform iOS & Android mobile apps using Flutter & React Native. (Team of 4)', '2026-11-13', '09:00 AM', 'Main Auditorium'),
(10, 'UI/UX Design Sprint', 'Master Figma wireframing, component design systems & user research. (Team of 3)', '2026-11-20', '01:30 PM', 'Design Studio'),
(11, 'DevOps & CI/CD Workshop', 'Automate build pipelines using GitHub Actions, Jenkins & Docker. (Team of 2)', '2026-11-27', '02:30 PM', 'Lab 204'),
(12, 'Competitive Coding Clash', 'Speed coding competition solving algorithmic problems & data structure puzzles. (Team of up to 5 members)', '2026-12-04', '04:00 PM', 'Lab 204'),
(13, 'QuantumXpo & Innovation Showcase', 'Showcase quantum & AI projects built by student teams (Up to 5 members) to industry leaders.', '2026-12-07', '10:00 AM', 'Main Auditorium'),
(14, 'Future Tech & Hardware Expo', 'Exhibition of IoT robotics, embedded systems & renewable energy prototypes. (Team of 4)', '2026-12-10', '11:30 AM', 'Open Ground');

INSERT IGNORE INTO bookings (id, event_id, student_name, student_email, status, qr_code, attendance_status) VALUES
(1, 1, 'Demo Student', 'student@example.com', 'booked', 'SE-TICKET-1-INIT-001', 'Not Attended'),
(2, 2, 'Demo Student', 'student@example.com', 'booked', 'SE-TICKET-2-INIT-002', 'Not Attended'),
(3, 3, 'Demo Student', 'student@example.com', 'booked', 'SE-TICKET-3-INIT-003', 'Not Attended'),
(4, 4, 'Demo Student', 'student@example.com', 'booked', 'SE-TICKET-4-INIT-004', 'Not Attended'),
(5, 5, 'Demo Student', 'student@example.com', 'booked', 'SE-TICKET-5-INIT-005', 'Not Attended'),
(6, 6, 'Demo Student', 'student@example.com', 'booked', 'SE-TICKET-6-INIT-006', 'Not Attended'),
(7, 7, 'Alex Johnson', 'alex@example.com', 'booked', 'SE-TICKET-7-INIT-007', 'Not Attended'),
(8, 8, 'Alex Johnson', 'alex@example.com', 'booked', 'SE-TICKET-8-INIT-008', 'Not Attended'),
(9, 9, 'John Doe', 'john@example.com', 'booked', 'SE-TICKET-9-INIT-009', 'Not Attended'),
(10, 10, 'John Doe', 'john@example.com', 'booked', 'SE-TICKET-10-INIT-010', 'Not Attended');

-- 4. Verification Queries
SELECT * FROM events;
SELECT * FROM bookings;