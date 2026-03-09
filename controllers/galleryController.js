const supabase = require('../config/supabase');

const getGallery = async (req, res) => {
    try {
        const { data, error } = await supabase.from('gallery').select('*');
        if (error) throw error;
        res.status(200).json({ data });
    } catch (error) {
        console.error('Error fetching gallery:', error);
        res.status(500).json({ error: 'Failed to fetch gallery.' });
    }
};

const addGallery = async (req, res) => {
    try {
        const { image_url, caption, category } = req.body;
        const { data, error } = await supabase.from('gallery').insert([{ image_url, caption, category }]).select();
        if (error) throw error;
        res.status(201).json({ message: 'Gallery image added successfully.', data });
    } catch (error) {
        console.error('Error adding gallery image:', error);
        res.status(500).json({ error: 'Failed to add gallery image.' });
    }
};

module.exports = { getGallery, addGallery };
