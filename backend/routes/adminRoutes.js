const express = require('express');
const router = express.Router();
const { getUsers, triggerRetargeting } = require('../controllers/adminController');

router.get('/users', getUsers);
router.post('/retarget', triggerRetargeting);

module.exports = router;