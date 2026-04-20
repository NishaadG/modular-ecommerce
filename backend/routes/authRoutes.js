const express = require('express');
const router = express.Router();
const { adminLogin, registerUser, loginUser } = require('../controllers/authController');

router.post('/admin-login', adminLogin);
router.post('/register', registerUser); // New
router.post('/login', loginUser);       // New

module.exports = router;