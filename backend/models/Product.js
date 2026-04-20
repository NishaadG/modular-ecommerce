const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    imageUrl: { type: String },
    // UNIT IV: We use these tags to segment the user's market profile
    categoryTags: [{ type: String }] 
});

module.exports = mongoose.model('Product', productSchema);