// This simulates the external Banking Network (Visa/Mastercard/Acquiring Bank)
exports.processBankTransaction = async (req, res) => {
    // The bank requires the actual card details to verify funds
    const { cardNumber, amount, merchantId } = req.body;

    console.log(`\n🏦 [EXTERNAL BANK API] Connection Established.`);
    console.log(`🏦 Verifying funds for Card: **** **** **** ${cardNumber.slice(-4)}`);

    // Simulate network delay and bank processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate basic fraud/fund checks (e.g., fail if card starts with '9')
    if (cardNumber.startsWith('9')) {
        console.log(`🏦 [BANK API] DECLINED: Insufficient Funds or Fraud Detected.`);
        return res.status(402).json({ status: "DECLINED", reason: "Insufficient Funds" });
    }

    // Simulate successful settlement routing
    console.log(`🏦 [BANK API] APPROVED. Funds hold placed for ₹${amount}.`);
    console.log(`🏦 Routing settlement to Merchant Account ID: ${merchantId}`);

    res.status(200).json({ 
        status: "APPROVED", 
        bankReferenceId: `BNK-${Date.now()}`,
        settlementDate: new Date(Date.now() + 86400000).toISOString() // Settles tomorrow
    });
};