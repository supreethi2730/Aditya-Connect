const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database(
    "./aditya_connect.db",
    (err) => {
        if (err) {
            console.log("❌ Database Error:", err.message);
        } else {
            console.log("✅ Connected to SQLite Database");
        }
    }
);


db.run(`
CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    course TEXT,
    year TEXT
)
`);


module.exports = db;