// backend/routes/authRoutes.js

const express = require('express');
const { signup, login } = require('../controllers/authController');

const router = express.Router();

// The full path will be /api/auth + /signup
router.post('/Signup', signup); 
router.post('/login', login);   

module.exports = router;