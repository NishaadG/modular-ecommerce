const User = require('../models/User');
const nodemailer = require('nodemailer');

// 1. Fetch all users to view Market Segmentation
exports.getUsers = async (req, res) => {
    try {
        // Fetch users but exclude their passwords for security
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch user data" });
    }
};

// 2. Unit IV: E-Advertising & Email Marketing Engine
exports.triggerRetargeting = async (req, res) => {
    const { targetEmail } = req.body;

    try {
        // Configure the NodeMailer transport
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // The Branded HTML Email Template
        const mailOptions = {
            from: `"Blank Threads Marketing" <${process.env.EMAIL_USER}>`,
            to: targetEmail,
            subject: "Your Minimalist Gear is Waiting. 🚀",
            html: `
                <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: auto; background: #0f172a; color: #f8fafc; padding: 30px; border-radius: 8px;">
                    <h1 style="color: #0ea5e9;">Blank Threads.</h1>
                    <h2>Notice something you liked?</h2>
                    <p style="color: #94a3b8; font-size: 16px;">
                        Our market analytics noticed you were browsing our latest tech-wear collections. 
                        Stock is running low on your favorite items. Jump back in and complete your setup.
                    </p>
                    <a href="http://localhost:5173" style="display: inline-block; background: #0ea5e9; color: white; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-top: 20px;">
                        Return to Shop
                    </a>
                    
                    <hr style="border-color: #333; margin-top: 40px;" />
                    
                    <p style="font-size: 11px; color: #64748b;">
                        *Legal Framework Compliance: You are receiving this email as part of our automated E-Advertising platform. 
                        To comply with global spam and marketing laws, you may <a href="#" style="color: #0ea5e9;">unsubscribe here</a> at any time. 
                        View our <a href="#" style="color: #0ea5e9;">Privacy Policy</a>.
                    </p>
                </div>
            `
        };

        // Send the email
        await transporter.sendMail(mailOptions);
        console.log(`UNIT IV LOG: Retargeting email successfully dispatched to ${targetEmail}`);
        
        res.status(200).json({ message: "Retargeting campaign triggered successfully." });
    } catch (error) {
        console.error("Email Engine Error:", error);
        res.status(500).json({ error: "Failed to dispatch marketing email." });
    }
};