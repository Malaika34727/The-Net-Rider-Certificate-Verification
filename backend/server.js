
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Database Connection
const db = require('./config/db');

// Authentication Routes
const authRoutes = require('./routes/authRoutes');

// Certificate Routes
const certificateRoutes = require('./routes/certificateRoutes');

// Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/certificates', certificateRoutes);

// Home Test Route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Proofmark Certificate Verification API is running!'
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
