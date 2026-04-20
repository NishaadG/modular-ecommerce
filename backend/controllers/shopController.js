const Product = require('../models/Product');
const User = require('../models/User');

// 1. Fetch the Catalog
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: "Failed to load catalog." });
    }
};

// 2. UNIT IV: Market Segmentation Engine
// This triggers silently in the background when a user clicks a product
exports.trackInterest = async (req, res) => {
    const { email, tags } = req.body; // e.g., tags: ["tech", "dark-mode"]

    try {
        // Find the user and push the new tags into their interests array
        // $addToSet ensures we don't get duplicate tags
        await User.findOneAndUpdate(
            { email: email },
            { $addToSet: { interests: { $each: tags } } }
        );
        
        console.log(`UNIT IV Log: Market segment updated for ${email}`);
        res.status(200).json({ message: "Market data tracked." });
    } catch (error) {
        res.status(500).json({ error: "Tracking failed." });
    }
};