const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/authMiddleware');
const supabase = require('../config/supabase');

router.get('/dashboard', requireAdmin, async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('inquiries')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        res.status(200).json({ leads: data });
    } catch (error) {
        console.error('Error in admin dashboard:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
});

module.exports = router;
