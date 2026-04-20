require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// --- UNIT III: SECURITY MIDDLEWARE ---
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');

// Initialize Database Connection
connectDB();

const app = express();

// 1. Application-Level Firewall (HTTP Headers)
app.use(helmet()); 

// 2. Cross-Origin & JSON Parsing
app.use(cors());
app.use(express.json());

// 3. Data Sanitization (Prevent NoSQL Injections)
app.use(mongoSanitize()); 

// 4. Global Intruder Protection (Rate Limiting)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    message: { error: "Error 429: Too Many Requests - IP Blocked." }
});
app.use('/api/', apiLimiter);

// --- MODULAR ROUTES ---
const shopRoutes = require('./routes/shopRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const authRoutes = require('./routes/authRoutes'); // Assuming you kept authController from earlier, if not skip this line
const bankRoutes = require('./routes/bankRoutes'); // 1. Import the bank

app.use('/api/shop', shopRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/auth', authRoutes); // Uncomment if you kept the admin login!
app.use('/api/bank', bankRoutes); // 2. Activate the bank route

app.get('/api/status', (req, res) => {
    res.json({ message: "Modular Engine is Online and Secured." });
});

const adminRoutes = require('./routes/adminRoutes'); // Add this import
app.use('/api/admin', adminRoutes); // Add this usage
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running in modular mode on port ${PORT}`);
});