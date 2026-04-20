const express = require('express');
const router = express.Router();
const { getProducts, trackInterest } = require('../controllers/shopController');

router.get('/products', getProducts);
router.post('/track', trackInterest);

module.exports = router;