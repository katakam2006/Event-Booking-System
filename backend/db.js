const mysql = require('mysql2');
require('dotenv').config();

// MySQL connection pool configuration
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'smartevent_db',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: true
});

const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

// Initialize SQLite database instance (active primary fallback)
const sqlitePath = path.resolve(__dirname, 'bookings.db');
const sqliteDb = new sqlite3.Database(sqlitePath);

// Ensure base schema exists in SQLite
sqliteDb.serialize(() => {
    sqliteDb.run(`
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            location TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    sqliteDb.run(`
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_id INTEGER NOT NULL,
            student_name TEXT NOT NULL,
            student_email TEXT NOT NULL,
            status TEXT DEFAULT 'booked',
            qr_code TEXT,
            attendance_status TEXT DEFAULT 'Not Attended',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (event_id) REFERENCES events(id)
        )
    `);
});

let isMySQLConnected = false;

// Promisified pool query helper with automatic SQLite fallback
const db = {
    isMySQL: () => isMySQLConnected,
    // Execute query returning array of rows (compatible with callback or Promise)
    query: (sql, params, callback) => {
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (isMySQLConnected && pool) {
            if (!callback) {
                return pool.promise().query(sql, params);
            }
            return pool.query(sql, params, callback);
        }
        if (!callback) {
            return new Promise((resolve, reject) => {
                sqliteDb.all(sql, params || [], (err, rows) => {
                    if (err) return reject(err);
                    resolve([rows]);
                });
            });
        }
        sqliteDb.all(sql, params || [], callback);
    },
    // SQLite-compatible helper: db.all(sql, params, callback)
    all: (sql, params, callback) => {
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (isMySQLConnected && pool) {
            return pool.query(sql, params, (err, results) => {
                if (err) return callback(err, null);
                callback(null, results);
            });
        }
        sqliteDb.all(sql, params || [], callback);
    },
    // SQLite-compatible helper: db.get(sql, params, callback) -> single row
    get: (sql, params, callback) => {
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (isMySQLConnected && pool) {
            return pool.query(sql, params, (err, results) => {
                if (err) return callback(err, null);
                callback(null, results && results.length > 0 ? results[0] : null);
            });
        }
        sqliteDb.get(sql, params || [], callback);
    },
    // SQLite-compatible helper: db.run(sql, params, callback)
    run: (sql, params, callback) => {
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (isMySQLConnected && pool) {
            return pool.query(sql, params, function (err, results) {
                if (err) return callback ? callback(err) : console.error(err);
                if (callback) {
                    const context = {
                        lastID: results ? results.insertId : null,
                        changes: results ? results.affectedRows : 0
                    };
                    callback.call(context, null, results);
                }
            });
        }
        sqliteDb.run(sql, params || [], function (err) {
            if (callback) {
                callback.call(this, err);
            }
        });
    },
    // SQLite-compatible helper: db.prepare(sql)
    prepare: (sql) => {
        if (isMySQLConnected && pool) {
            return {
                run: function (params, callback) {
                    if (typeof params === 'function') {
                        callback = params;
                        params = [];
                    }
                    pool.query(sql, params, function (err, results) {
                        if (err) return callback ? callback(err) : console.error(err);
                        if (callback) {
                            const context = {
                                lastID: results ? results.insertId : null,
                                changes: results ? results.affectedRows : 0
                            };
                            callback.call(context, null, results);
                        }
                    });
                },
                finalize: () => {}
            };
        }
        const stmt = sqliteDb.prepare(sql);
        return {
            run: function (params, callback) {
                if (typeof params === 'function') {
                    callback = params;
                    params = [];
                }
                stmt.run(params || [], function (err) {
                    if (callback) callback.call(this, err);
                });
            },
            finalize: () => {
                try { stmt.finalize(); } catch (e) {}
            }
        };
    }
};

// Initialize MySQL Database, Create Tables, and Auto-Migrate existing SQLite data into MySQL automatically
function initDB() {
    const fs = require('fs');
    const path = require('path');

    // 1. Ensure MySQL database exists (Connect without DB first to auto-create database if missing)
    const rootConn = mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 3306
    });

    rootConn.connect((err) => {
        if (err) {
            console.log(`[Database Notice] MySQL not connected (${err.message}). Active database: SQLite (bookings.db).`);
            return;
        }

        const dbName = process.env.DB_NAME || 'smartevent_db';
        rootConn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`, (err) => {
            rootConn.end();
            if (err) {
                console.log(`[Database Notice] MySQL DB creation error (${err.message}). Active database: SQLite (bookings.db).`);
                return;
            }

            // 2. Connect via Pool and Initialize Tables
            pool.getConnection((poolErr, connection) => {
                if (poolErr) {
                    console.log(`[Database Notice] MySQL Pool connect error (${poolErr.message}). Active database: SQLite (bookings.db).`);
                    return;
                }

                isMySQLConnected = true;
                console.log(`[MySQL] Connected to database "${dbName}" successfully.`);
                connection.release();

                const createEventsTable = `
                    CREATE TABLE IF NOT EXISTS events (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        title VARCHAR(255) NOT NULL,
                        description TEXT,
                        date VARCHAR(50) NOT NULL,
                        time VARCHAR(50) NOT NULL,
                        location VARCHAR(255),
                        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                    );
                `;

                const createBookingsTable = `
                    CREATE TABLE IF NOT EXISTS bookings (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        event_id INT NOT NULL,
                        student_name VARCHAR(255) NOT NULL,
                        student_email VARCHAR(255) NOT NULL,
                        status VARCHAR(50) DEFAULT 'booked',
                        qr_code VARCHAR(255),
                        attendance_status VARCHAR(50) DEFAULT 'Not Attended',
                        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                        FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
                    );
                `;

                pool.query(createEventsTable, (err) => {
                    if (err) console.error('Error creating events table:', err.message);
                    pool.query(createBookingsTable, (err) => {
                        if (err) console.error('Error creating bookings table:', err.message);
                        console.log('[MySQL] Schema initialized successfully.');

                        // 3. Seed Default Events if empty
                        db.get("SELECT COUNT(*) as count FROM events", (err, row) => {
                            if (!err && row && row.count === 0) {
                                const tomorrow = new Date();
                                tomorrow.setDate(tomorrow.getDate() + 1);
                                const tomorrowStr = tomorrow.toISOString().split('T')[0];

                                const nextWeek = new Date();
                                nextWeek.setDate(nextWeek.getDate() + 7);
                                const nextWeekStr = nextWeek.toISOString().split('T')[0];

                                const insertSql = "INSERT INTO events (title, description, date, time, location) VALUES ?";
                                const values = [
                                    ["Mid-Term Mathematics Test", "Comprehensive exam covering Algebra & Calculus", tomorrowStr, "10:00 AM", "Hall A"],
                                    ["Physics Practical Assessment", "Lab assessment on Thermodynamics", tomorrowStr, "02:00 PM", "Lab 3"],
                                    ["Computer Science Fundamentals Test", "DSA and OOP Principles evaluation", nextWeekStr, "11:00 AM", "Online"]
                                ];
                                pool.query(insertSql, [values], (err) => {
                                    if (!err) console.log('[MySQL] Sample events seeded successfully.');
                                });
                            }
                        });

                        // 4. Automatic Migration from existing SQLite (bookings.db) if present
                        const sqlitePath = path.resolve(__dirname, 'bookings.db');
                        if (fs.existsSync(sqlitePath)) {
                            try {
                                const sqlite3 = require('sqlite3').verbose();
                                const sqliteDb = new sqlite3.Database(sqlitePath, sqlite3.OPEN_READONLY, (sqErr) => {
                                    if (sqErr) return;
                                    console.log('[Migration] Found existing SQLite bookings.db. Syncing data into MySQL...');

                                    // Migrate Events
                                    sqliteDb.all("SELECT * FROM events", [], (err, events) => {
                                        if (!err && events && events.length > 0) {
                                            events.forEach(ev => {
                                                pool.query(
                                                    "INSERT IGNORE INTO events (id, title, description, date, time, location) VALUES (?, ?, ?, ?, ?, ?)",
                                                    [ev.id, ev.title, ev.description || '', ev.date, ev.time, ev.location || '']
                                                );
                                            });
                                        }
                                    });

                                    // Migrate Bookings
                                    sqliteDb.all("SELECT * FROM bookings", [], (err, bookings) => {
                                        if (!err && bookings && bookings.length > 0) {
                                            bookings.forEach(b => {
                                                pool.query(
                                                    "INSERT IGNORE INTO bookings (id, event_id, student_name, student_email, status, qr_code, attendance_status) VALUES (?, ?, ?, ?, ?, ?, ?)",
                                                    [b.id, b.event_id, b.student_name, b.student_email, b.status || 'booked', b.qr_code || '', b.attendance_status || 'Not Attended']
                                                );
                                            });
                                            console.log(`[Migration] ✅ Successfully migrated ${bookings.length} existing bookings into MySQL!`);
                                        }
                                    });
                                });
                            } catch (migErr) {
                                console.log('[Migration Info] SQLite migration skipped:', migErr.message);
                            }
                        }
                    });
                });
            });
        });
    });
}

initDB();

module.exports = db;
