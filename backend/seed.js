require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');

// Connect to DB
connectDB();

const seedData = async () => {
    try {
        // Clear existing data to prevent duplicates
        await Product.deleteMany();
        await User.deleteMany();

        // Inject the Blank Threads Catalog
        const products = [
            {
                name: "The Classic Cotton Crewneck",
                price: 799,
                description: "Your everyday premium cotton t-shirt. Simple and comfortable.",
                categoryTags: ["casual", "everyday", "cotton"]
            },
            {
                name: "The Performance Activewear Tee",
                price: 1499,
                description: "Moisture-wicking material built for the gym or outdoor runs.",
                categoryTags: ["fitness", "gym", "activewear"]
            },
            {
                name: "The Vintage Graphic Heavyweight",
                price: 1299,
                description: "Thick fabric with a retro street-style graphic print.",
                categoryTags: ["graphic", "streetwear", "vintage"]
            }
        ];

        await Product.insertMany(products);

        // Create a dummy test user for your demo
        await User.create({
            email: "tester@blankthreads.com",
            interests: []
        });

        console.log("✅ Blank Threads Catalog Seeded Successfully.");
        process.exit();
    } catch (error) {
        console.error("❌ Seeding Failed:", error);
        process.exit(1);
    }
};

seedData();