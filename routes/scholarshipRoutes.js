const express = require('express');
const router = express.Router();
const { getScholarships, addScholarship } = require('../controllers/scholarshipController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', getScholarships);
router.post('/', requireAdmin, addScholarship);

module.exports = router;
