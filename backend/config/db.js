
const mysql = require('mysql2');

require('dotenv').config();

// MySQL Connection Pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    // Keep MySQL DATE values as YYYY-MM-DD strings
    dateStrings: ['DATE']
});

// Test Database Connection
db.getConnection((err, connection) => {
    if (err) {
        console.error('MySQL Connection Failed:', {
            code: err.code,
            message: err.message
        });
        return;
    }

    console.log('MySQL Database Connected Successfully!');

    connection.release();
});

module.exports = db;
