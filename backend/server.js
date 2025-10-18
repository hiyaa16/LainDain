// backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
// --- NEW: Import Auth Routes ---
const authRoutes = require('./routes/authRoutes'); 

// Load environment variables (like MONGO_URI) from .env file
dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// Enable CORS for frontend communication
app.use(cors()); 
// Allows Express to read JSON data sent in the request body (CRITICAL FOR POST REQUESTS)
app.use(express.json()); 

// --- Database Connection ---
const MONGO_URI = process.env.MONGO_URI;

// Check if URI is loaded before attempting connection
if (!MONGO_URI) {
    console.error("FATAL ERROR: MONGO_URI is not defined in the .env file!");
    process.exit(1); 
}

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully! 🚀'))
    .catch(err => {
        console.error('MongoDB connection error. Please check your .env file and network:', err);
        process.exit(1); 
    });

// ------------------------------------
// --- NEW: Route Handling Middleware ---
// All requests starting with /api/auth will be handled by authRoutes
app.use('/api/auth', authRoutes); 
// ------------------------------------


// --- Basic Route (Test) ---
app.get('/', (req, res) => {
    res.send('Lain Dain Backend API is running!');
});


// --- Start Server ---
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});