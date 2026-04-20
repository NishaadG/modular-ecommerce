const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// 1. ADMIN LOGIN (Existing)
exports.adminLogin = (req, res) => {
    const { email, password } = req.body;
    if (email === 'admin@blankthreads.com' && password === 'admin123') {
        const token = jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ token, message: "Admin Authenticated" });
    } else {
        res.status(401).json({ error: "Invalid admin credentials" });
    }
};

// 2. USER REGISTRATION
exports.registerUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: "User already exists" });

        // Hash the password for security
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({ email, password: hashedPassword, interests: [] });
        
        // Auto-login after registration
        const token = jwt.sign({ userId: newUser._id, email: newUser.email, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({ token, email: newUser.email, message: "Registration successful" });
    } catch (error) {
        res.status(500).json({ error: "Server error during registration" });
    }
};

// 3. USER LOGIN
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: "User not found" });

        // Check password against hash
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

        const token = jwt.sign({ userId: user._id, email: user.email, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(200).json({ token, email: user.email, message: "Login successful" });
    } catch (error) {
        res.status(500).json({ error: "Server error during login" });
    }
};