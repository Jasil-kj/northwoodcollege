const express = require('express');
const router = express.Router();
const { getGallery, addGallery } = require('../controllers/galleryController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', getGallery);
router.post('/', requireAdmin, addGallery);

module.exports = router;
