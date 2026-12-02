-- =====================================================================
-- SMART EVENT BOOKING SYSTEM - COMPLETE MYSQL DATASET & WORKBENCH SCRIPT
-- Open this file directly in MySQL Workbench (File -> Open SQL Script)
-- Then click the ⚡ (Execute) button to create & display all tables!
-- =====================================================================

CREATE DATABASE IF NOT EXISTS smartevent_db;
USE smartevent_db;

-- ---------------------------------------------------------------------
-- 1. DROP EXISTING TABLES (In safe foreign key order)
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS quizzes;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS students;

-- ---------------------------------------------------------------------
-- 2. CREATE TABLE: students (Stores student and user details)
-- ---------------------------------------------------------------------
CREATE TABLE students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) DEFAULT 'student',
    degree VARCHAR(100),
    branch VARCHAR(100),
    year VARCHAR(50),
    college VARCHAR(255),
    roll_number VARCHAR(100),
    phone VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 3. CREATE TABLE: events (Stores event information)
-- ---------------------------------------------------------------------
CREATE TABLE events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    tag VARCHAR(100),
    department VARCHAR(100),
    date VARCHAR(50),
    time VARCHAR(50),
    venue VARCHAR(255),
    max_team_size INT DEFAULT 1,
    total_seats INT DEFAULT 50,
    rating DECIMAL(3,1) DEFAULT 4.5,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 4. CREATE TABLE: bookings (Stores event registrations)
-- ---------------------------------------------------------------------
CREATE TABLE bookings (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    event_id INT,
    event_title VARCHAR(255),
    student_name VARCHAR(255),
    student_email VARCHAR(255),
    status VARCHAR(50) DEFAULT 'booked',
    attendance_status VARCHAR(50) DEFAULT 'Not Attended',
    qr_code VARCHAR(255),
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE SET NULL
);

-- ---------------------------------------------------------------------
-- 5. CREATE TABLE: quizzes (Stores quiz and assessment details)
-- ---------------------------------------------------------------------
CREATE TABLE quizzes (
    quiz_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    category VARCHAR(100),
    mode VARCHAR(50),
    level VARCHAR(50),
    status VARCHAR(50),
    start_time VARCHAR(50),
    end_time VARCHAR(50),
    duration_minutes INT DEFAULT 30,
    total_questions INT DEFAULT 15,
    passing_score VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------
-- 6. INSERT DATA INTO: students (15 Unique Records)
-- ---------------------------------------------------------------------
INSERT INTO students (student_id, name, email, role, degree, branch, year, college, roll_number, phone) VALUES
(1, 'Demo Student', 'student@example.com', 'student', 'B.Tech', 'Computer Science', '3rd Year', 'Aditya University', '21A91A0501', '+91 9876543210'),
(2, 'Katakam Dhanushya', 'katakamdhanushya@gmail.com', 'student', 'B.Tech', 'Computer Science', '3rd Year', 'Aditya University', '22A91A0512', '+91 9876543211'),
(3, 'Aditya Verma', 'aditya@example.com', 'organizer', 'B.Tech', 'Computer Science', '4th Year', 'Aditya University', '20A91A0520', '+91 9876543212'),
(4, 'Priya Sharma', 'priya@example.com', 'student', 'B.Tech', 'Electronics & Comm', '3rd Year', 'Aditya University', '21A91A0415', '+91 9876543213'),
(5, 'Rahul Mehta', 'rahul@example.com', 'student', 'B.Tech', 'Information Tech', '2nd Year', 'Aditya University', '22A91A1234', '+91 9876543214'),
(6, 'Ananya Reddy', 'ananya@example.com', 'student', 'B.Tech', 'AI & Data Science', '3rd Year', 'Aditya University', '21A91A4201', '+91 9876543215'),
(7, 'Alex Johnson', 'alex@example.com', 'student', 'B.Tech', 'Computer Science', '4th Year', 'Aditya University', '20A91A0588', '+91 9876543216'),
(8, 'Sarah Connor', 'sarah@example.com', 'organizer', 'B.Tech', 'Cyber Security', '4th Year', 'Aditya University', '20A91A4601', '+91 9876543217'),
(9, 'John Doe', 'john@example.com', 'student', 'B.Tech', 'Mechanical Eng', '2nd Year', 'Aditya University', '22A91A0310', '+91 9876543218'),
(10, 'Michael Scott', 'michael@example.com', 'student', 'MBA', 'Management', '1st Year', 'Aditya University', '23A91E0012', '+91 9876543219'),
(11, 'Dwight Schrute', 'dwight@example.com', 'student', 'B.Tech', 'Agriculture & Tech', '4th Year', 'Aditya University', '20A91A3502', '+91 9876543220'),
(12, 'Jim Halpert', 'jim@example.com', 'student', 'B.Tech', 'Design Studio', '3rd Year', 'Aditya University', '21A91A0567', '+91 9876543221'),
(13, 'Rohan Gupta', 'rohan@example.com', 'student', 'B.Tech', 'Data Science', '2nd Year', 'Aditya University', '22A91A4405', '+91 9876543222'),
(14, 'Sneha Patil', 'sneha@example.com', 'student', 'B.Tech', 'Robotics', '3rd Year', 'Aditya University', '21A91A0450', '+91 9876543223'),
(15, 'Vikram Singh', 'vikram@example.com', 'student', 'B.Tech', 'Electronics', '4th Year', 'Aditya University', '20A91A0410', '+91 9876543224');

-- ---------------------------------------------------------------------
-- 7. INSERT DATA INTO: events (20 Unique Records)
-- ---------------------------------------------------------------------
INSERT INTO events (event_id, title, tag, department, date, time, venue, max_team_size, total_seats, rating, description) VALUES
(1, 'AI & ML Workshop', 'Workshop', 'Computer Science', '2026-10-15', '10:00 AM', 'Lab 204', 1, 60, 4.8, 'Hands-on session on building ML models with Python, PyTorch & Scikit-Learn.'),
(2, 'Hackathon 2026', 'Hackathon', 'Computer Science', '2026-10-22', '09:00 AM', 'Main Auditorium', 4, 120, 4.9, '24-hour non-stop hackathon building real-world AI & Web3 applications.'),
(3, 'Web Dev Bootcamp', 'Workshop', 'Computer Science', '2026-10-28', '02:00 PM', 'Lab 204', 2, 80, 4.7, 'Full-stack development with HTML5, CSS3, JavaScript, React & Node.js.'),
(4, 'Cultural Fest 2026', 'Cultural', 'Management', '2026-11-05', '11:00 AM', 'Open Ground', 5, 200, 4.9, 'Annual campus cultural extravaganza with concerts, dance & drama performances.'),
(5, 'Cloud Computing Seminar', 'Seminar', 'Electronics', '2026-11-12', '03:00 PM', 'Room 301', 1, 50, 4.6, 'Architecting scalable cloud microservices with AWS, Docker & Kubernetes.'),
(6, 'Robotics Challenge', 'Hackathon', 'Mechanical', '2026-11-18', '09:30 AM', 'Lab 204', 3, 30, 4.8, 'Design, program & race autonomous obstacle-avoiding bots.'),
(7, 'Cyber Security Masterclass', 'Workshop', 'Computer Science', '2026-11-25', '11:00 AM', 'Room 301', 2, 45, 4.7, 'Ethical hacking, penetration testing & network defense basics.'),
(8, 'Data Science Summit', 'Seminar', 'Management', '2026-11-30', '10:30 AM', 'Main Auditorium', 1, 90, 4.5, 'Keynote talks on Big Data, SQL analytics & predictive modeling.'),
(9, 'Mobile App Hackathon', 'Hackathon', 'Computer Science', '2026-12-05', '09:00 AM', 'Main Auditorium', 4, 70, 4.8, 'Build cross-platform iOS & Android mobile apps using Flutter & React Native.'),
(10, 'UI/UX Design Sprint', 'Workshop', 'Design Studio', '2026-12-10', '01:30 PM', 'Design Studio', 3, 40, 4.9, 'Master Figma wireframing, component design systems & user research.'),
(11, 'DevOps & CI/CD Workshop', 'Workshop', 'Computer Science', '2026-12-15', '02:30 PM', 'Lab 204', 2, 55, 4.7, 'Automate build pipelines using GitHub Actions, Jenkins & Docker.'),
(12, 'Competitive Coding Clash', 'Hackathon', 'Computer Science', '2026-12-20', '04:00 PM', 'Lab 204', 5, 100, 4.9, 'Speed coding competition solving algorithmic problems & data structure puzzles.'),
(13, 'QuantumXpo & Innovation Showcase', 'Project Expo', 'Computer Science', '2026-12-24', '10:00 AM', 'Main Auditorium', 5, 150, 4.9, 'Showcase quantum & AI projects built by student teams to industry leaders.'),
(14, 'Future Tech & Hardware Expo', 'Project Expo', 'Electronics', '2026-12-28', '11:30 AM', 'Open Ground', 4, 100, 4.8, 'Exhibition of IoT robotics, embedded systems & renewable energy prototypes.'),
(15, 'Solo Coding Championship 2026', 'Coding', 'Computer Science', '2026-10-18', '11:00 AM', 'Lab 102', 1, 50, 4.9, '1-on-1 solo competitive programming contest testing algorithms speed.'),
(16, 'Tech Talk & Career Seminar', 'Seminar', 'Electronics', '2026-10-24', '03:30 PM', 'Auditorium B', 1, 100, 4.7, 'Industry experts share insights on AI careers and tech resume building.'),
(17, 'Blockchain & Smart Contracts Bootcamp', 'Workshop', 'Computer Science', '2026-11-02', '10:00 AM', 'Lab 305', 2, 60, 4.8, 'Learn Solidity, Ethereum micro-transactions and decentralized finance DApps.'),
(18, 'Augmented Reality & VR Expo', 'Project Expo', 'Design Studio', '2026-11-08', '01:00 PM', 'Innovation Center', 3, 80, 4.7, 'Explore Unity 3D spatial computing, Oculus headsets and ARKit development.'),
(19, 'Natural Language Processing Masterclass', 'Workshop', 'Computer Science', '2026-11-14', '09:00 AM', 'Lab 204', 1, 50, 4.9, 'Building LLMs, Transformers, BERT and RAG AI applications using Python.'),
(20, 'Game Development 48H Sprint', 'Hackathon', 'Computer Science', '2026-11-22', '10:00 AM', 'Gaming Arena', 4, 60, 4.8, 'Design 2D and 3D indie games with Unreal Engine 5 and C++.');

-- ---------------------------------------------------------------------
-- 8. INSERT DATA INTO: bookings (15 Unique Records - 1 booking per student, no duplicate events)
-- ---------------------------------------------------------------------
INSERT INTO bookings (booking_id, event_id, event_title, student_name, student_email, status, attendance_status, qr_code, booking_date) VALUES
(1, 1, 'AI & ML Workshop', 'Demo Student', 'student@example.com', 'booked', 'Attended', 'SE-TICKET-01-STUDENT', '2026-10-01 10:15:00'),
(2, 2, 'Hackathon 2026', 'Katakam Dhanushya', 'katakamdhanushya@gmail.com', 'booked', 'Attended', 'SE-TICKET-02-KATAKAM', '2026-10-02 11:30:00'),
(3, 3, 'Web Dev Bootcamp', 'Aditya Verma', 'aditya@example.com', 'booked', 'Attended', 'SE-TICKET-03-ADITYA', '2026-10-03 09:45:00'),
(4, 4, 'Cultural Fest 2026', 'Priya Sharma', 'priya@example.com', 'booked', 'Not Attended', 'SE-TICKET-04-PRIYA', '2026-10-04 14:20:00'),
(5, 5, 'Cloud Computing Seminar', 'Rahul Mehta', 'rahul@example.com', 'booked', 'Attended', 'SE-TICKET-05-RAHUL', '2026-10-05 16:10:00'),
(6, 6, 'Robotics Challenge', 'Ananya Reddy', 'ananya@example.com', 'booked', 'Attended', 'SE-TICKET-06-ANANYA', '2026-10-06 10:00:00'),
(7, 7, 'Cyber Security Masterclass', 'Alex Johnson', 'alex@example.com', 'booked', 'Attended', 'SE-TICKET-07-ALEX', '2026-10-07 12:00:00'),
(8, 8, 'Data Science Summit', 'Sarah Connor', 'sarah@example.com', 'booked', 'Attended', 'SE-TICKET-08-SARAH', '2026-10-08 09:15:00'),
(9, 9, 'Mobile App Hackathon', 'John Doe', 'john@example.com', 'booked', 'Not Attended', 'SE-TICKET-09-JOHN', '2026-10-09 13:40:00'),
(10, 10, 'UI/UX Design Sprint', 'Michael Scott', 'michael@example.com', 'booked', 'Attended', 'SE-TICKET-10-MICHAEL', '2026-10-10 15:20:00'),
(11, 11, 'DevOps & CI/CD Workshop', 'Dwight Schrute', 'dwight@example.com', 'booked', 'Attended', 'SE-TICKET-11-DWIGHT', '2026-10-11 11:05:00'),
(12, 12, 'Competitive Coding Clash', 'Jim Halpert', 'jim@example.com', 'cancelled', 'Not Attended', 'SE-TICKET-12-JIM', '2026-10-12 17:30:00'),
(13, 13, 'QuantumXpo & Innovation Showcase', 'Rohan Gupta', 'rohan@example.com', 'booked', 'Attended', 'SE-TICKET-13-ROHAN', '2026-10-13 10:45:00'),
(14, 14, 'Future Tech & Hardware Expo', 'Sneha Patil', 'sneha@example.com', 'booked', 'Attended', 'SE-TICKET-14-SNEHA', '2026-10-14 09:50:00'),
(15, 15, 'Solo Coding Championship 2026', 'Vikram Singh', 'vikram@example.com', 'booked', 'Attended', 'SE-TICKET-15-VIKRAM', '2026-10-15 14:15:00');

-- ---------------------------------------------------------------------
-- 9. INSERT DATA INTO: quizzes (13 Unique Records - All distinct titles)
-- ---------------------------------------------------------------------
INSERT INTO quizzes (quiz_id, title, subject, category, mode, level, status, start_time, end_time, duration_minutes, total_questions, passing_score) VALUES
(1, 'Tech Coach Test - Letter Series', 'Letter Series', 'Logical Ability', 'test', 'any', 'expired', '13-03-2026 18:00', '15-03-2026 23:00', 30, 15, '60%'),
(2, 'Tech Coach Test - Vocabulary', 'Vocabulary', 'Verbal Ability', 'test', 'any', 'expired', '13-03-2026 18:00', '15-03-2026 23:00', 30, 20, '60%'),
(3, 'Tech Coach Test - Profit and Loss', 'Profit and Loss', 'Arithmetic Ability', 'test', 'easy', 'attempted', '27-02-2026 18:00', '01-03-2026 23:00', 45, 20, '70%'),
(4, 'Tech Coach Test - AI & ML Evaluation', 'AI & ML Model Evaluation', 'AI & Data Science', 'test', 'medium', 'active', '12-04-2026 10:00', '14-04-2026 22:00', 60, 25, '70%'),
(5, 'Tech Coach Test - Full Stack React & Node', 'Full Stack React & Node Assessment', 'Web Development', 'test', 'hard', 'active', '02-05-2026 14:00', '05-05-2026 23:00', 60, 30, '75%'),
(6, 'Tech Coach Test - Cloud Architecture', 'Cloud Architecture & AWS Services', 'Cloud & DevOps', 'test', 'medium', 'upcoming', '28-04-2026 15:00', '30-04-2026 20:00', 45, 25, '70%'),
(7, 'Tech Coach Test - Cyber Security', 'Cyber Security Penetration Quiz', 'Cyber Security', 'test', 'hard', 'upcoming', '18-05-2026 11:00', '20-05-2026 23:00', 60, 25, '75%'),
(8, 'Tech Coach Test - Robotics Control', 'Robotics Control Systems', 'Robotics', 'test', 'easy', 'expired', '10-02-2026 09:30', '12-02-2026 23:00', 30, 15, '60%'),
(9, 'Tech Coach Test - Mobile App Dev', 'Mobile App Flutter & React Native', 'Mobile Dev', 'test', 'medium', 'upcoming', '01-06-2026 09:00', '03-06-2026 22:00', 45, 20, '70%'),
(10, 'Tech Coach Test - UI/UX Design', 'UI/UX Wireframing & Design Systems', 'UI/UX Design', 'test', 'easy', 'attempted', '20-01-2026 13:30', '22-01-2026 20:00', 30, 15, '60%'),
(11, 'Grand Assessment - Full Stack Engineering', 'Full Stack Engineering Grand Test', 'Technical', 'grand', 'hard', 'attempted', '01-03-2026 09:00', '01-03-2026 18:00', 120, 60, '75%'),
(12, 'Grand Assessment - Aptitude & Reasoning', 'Aptitude & Reasoning Mega Mock', 'Logical Ability', 'grand', 'hard', 'expired', '15-02-2026 10:00', '16-02-2026 20:00', 90, 50, '70%'),
(13, 'Grand Assessment - Global AI & Data Science', 'Global AI & Data Science Grand Mock', 'AI & Data Science', 'grand', 'all', 'active', '10-04-2026 08:00', '15-04-2026 20:00', 120, 60, '70%');

-- =====================================================================
-- 10. RUN SELECT QUERIES TO DISPLAY EACH TABLE IN MYSQL WORKBENCH
-- =====================================================================
-- Table 1: Students & User Profiles
SELECT * FROM students;

-- Table 2: Events & Competitions Catalog
SELECT * FROM events;

-- Table 3: Registrations & Passes with QR codes
SELECT * FROM bookings;

-- Table 4: Quizzes & Skill Assessments
SELECT * FROM quizzes;
