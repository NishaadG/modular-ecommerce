const express = require('express');
const router = express.Router();
const { processCheckout } = require('../controllers/paymentController');

router.post('/checkout', processCheckout);

module.exports = router;