const express = require('express');
const router = express.Router();
const { getDepartments, addDepartment } = require('../controllers/departmentController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', getDepartments);
router.post('/', requireAdmin, addDepartment);

module.exports = router;
