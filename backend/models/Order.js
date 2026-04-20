const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    productName: { type: String, required: true },
    amount: { type: Number, required: true },
    // UNIT III: Digital Token-based E-payment systems
    paymentToken: { type: String, required: true }, 
    status: { type: String, default: 'Vault_Secured' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);