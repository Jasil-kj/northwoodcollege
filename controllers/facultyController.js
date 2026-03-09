const supabase = require('../config/supabase');

const getFaculty = async (req, res) => {
    try {
        const { data, error } = await supabase.from('faculty').select('*');
        if (error) throw error;
        res.status(200).json({ data });
    } catch (error) {
        console.error('Error fetching faculty:', error);
        res.status(500).json({ error: 'Failed to fetch faculty.' });
    }
};

const addFaculty = async (req, res) => {
    try {
        const { name, title, department, photo, description } = req.body;
        const { data, error } = await supabase.from('faculty').insert([{ name, title, department, photo, description }]).select();
        if (error) throw error;
        res.status(201).json({ message: 'Faculty added successfully.', data });
    } catch (error) {
        console.error('Error adding faculty:', error);
        res.status(500).json({ error: 'Failed to add faculty.' });
    }
};

module.exports = { getFaculty, addFaculty };
