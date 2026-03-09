const express = require('express');
const router = express.Router();
const { getFaculty, addFaculty } = require('../controllers/facultyController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', getFaculty);
router.post('/', requireAdmin, addFaculty);

module.exports = router;
