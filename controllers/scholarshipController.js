const supabase = require('../config/supabase');

const getScholarships = async (req, res) => {
    try {
        const { data, error } = await supabase.from('scholarships').select('*');
        if (error) throw error;
        res.status(200).json({ data });
    } catch (error) {
        console.error('Error fetching scholarships:', error);
        res.status(500).json({ error: 'Failed to fetch scholarships.' });
    }
};

const addScholarship = async (req, res) => {
    try {
        const { title, description, apply_link } = req.body;
        const { data, error } = await supabase.from('scholarships').insert([{ title, description, apply_link }]).select();
        if (error) throw error;
        res.status(201).json({ message: 'Scholarship added successfully.', data });
    } catch (error) {
        console.error('Error adding scholarship:', error);
        res.status(500).json({ error: 'Failed to add scholarship.' });
    }
};

module.exports = { getScholarships, addScholarship };
