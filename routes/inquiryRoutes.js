const express = require('express');
const router = express.Router();
const { createInquiry, getInquiries } = require('../controllers/inquiryController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.post('/', createInquiry);
router.get('/', requireAdmin, getInquiries);

module.exports = router;
