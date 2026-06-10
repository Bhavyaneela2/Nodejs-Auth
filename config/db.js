const mysql2 = require("mysql2");

// ✅ values come from .env automatically
const pool = mysql2.createPool({
    host: process.env.DB_HOST,         // "localhost"
    user: process.env.DB_USER,         // "root"
    password: process.env.DB_PASSWORD, // "root"
    database: process.env.DB_NAME,     // "project1_db"
});

pool.getConnection((err, connection) => {
    if (err) {
        console.log("DB Connection Failed ❌", err.message);
    } else {
        console.log("DB Connected ✅");
        connection.release();
    }
});

module.exports = pool.promise();