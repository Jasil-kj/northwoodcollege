const supabase = require('../config/supabase');

const getDepartments = async (req, res) => {
    try {
        const { data, error } = await supabase.from('departments').select('*');
        if (error) throw error;
        res.status(200).json({ data });
    } catch (error) {
        console.error('Error fetching departments:', error);
        res.status(500).json({ error: 'Failed to fetch departments.' });
    }
};

const addDepartment = async (req, res) => {
    try {
        const { name, icon, description } = req.body;
        const { data, error } = await supabase.from('departments').insert([{ name, icon, description }]).select();
        if (error) throw error;
        res.status(201).json({ message: 'Department added successfully.', data });
    } catch (error) {
        console.error('Error adding department:', error);
        res.status(500).json({ error: 'Failed to add department.' });
    }
};

module.exports = { getDepartments, addDepartment };
