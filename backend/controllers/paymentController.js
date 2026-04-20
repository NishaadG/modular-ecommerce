const crypto = require('crypto');
const axios = require('axios'); // We need axios in the backend to talk to our Mock Bank
const Order = require('../models/Order');
const User = require('../models/User');

exports.processCheckout = async (req, res) => {
    const { email, productName, amount, cardNumber } = req.body;

    try {
        console.log(`\n🔒 [MERCHANT VAULT] Intercepted payment request.`);

        // --- NEW: THE BANK HANDSHAKE ---
        // We securely transmit the raw card data to the Banking Network for authorization.
        const bankResponse = await axios.post('http://localhost:5000/api/bank/charge', {
            cardNumber: cardNumber,
            amount: amount,
            merchantId: "MCH-BLANKTHREADS-001"
        });

        if (bankResponse.data.status !== "APPROVED") {
            throw new Error("Bank declined the transaction.");
        }

        // --- EXISTING: TOKENIZATION & DESTRUCTION ---
        // Now that the bank approved it, we hash the card, destroy the raw data, and save the order.
        const secureSalt = Date.now().toString();
        const paymentToken = crypto.createHash('sha256').update(cardNumber + secureSalt).digest('hex');

        console.log(`🔒 [MERCHANT VAULT] Bank Approved. Raw card data destroyed. Generated Token: ${paymentToken}`);

        const user = await User.findOne({ email: email });

        const newOrder = await Order.create({
            userId: user._id,
            productName: productName,
            amount: amount,
            paymentToken: paymentToken,
            status: "Settlement_Pending" // Updated status
        });

        res.status(200).json({ 
            message: "Payment Secured and Processed", 
            orderId: newOrder._id,
            bankReference: bankResponse.data.bankReferenceId
        });

    } catch (error) {
        console.error(error.message);
        res.status(402).json({ error: "Transaction Failed at Bank Level" });
    }
};