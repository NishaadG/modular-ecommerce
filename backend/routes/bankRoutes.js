const express = require('express');
const router = express.Router();
const { processBankTransaction } = require('../controllers/bankController');

// In reality, this would be on a completely different server at the bank.
router.post('/charge', processBankTransaction);

module.exports = router;