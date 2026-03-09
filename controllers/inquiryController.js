const supabase = require('../config/supabase');
const sendEmail = require('../utils/sendEmail');
const sendWhatsApp = require('../utils/sendWhatsApp');

const createInquiry = async (req, res) => {
    try {
        const { name, phone, email, course, message } = req.body;

        if (!name || !email) {
            return res.status(400).json({ error: 'Name and email are required.' });
        }

        // Send Email & WhatsApp asynchronously
        sendEmail({ name, phone, email, course, message }).catch(e => console.error('Email mock fail', e.message));
        sendWhatsApp({ name, phone, email, course, message }).catch(e => console.error('WA mock fail', e.message));

        // Insert into Supabase
        try {
            const { data, error } = await supabase
                .from('inquiries')
                .insert([{ name, phone, email, course, message }])
                .select();

            if (error) throw error;
            return res.status(201).json({ message: 'Inquiry submitted successfully.', data });
        } catch (supabaseError) {
            console.error('Supabase not configured yet:', supabaseError.message);
            // If Supabase isn't configured, mock the success to test the frontend!
            return res.status(201).json({ message: 'Mock Inquiry submitted successfully.', data: [{ name, email }] });
        }

    } catch (error) {
        console.error('Error in createInquiry:', error);
        res.status(500).json({ error: 'Failed to submit inquiry.' });
    }
};

const getInquiries = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('inquiries')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        res.status(200).json({ data });
    } catch (error) {
        console.error('Error in getInquiries:', error);
        res.status(500).json({ error: 'Failed to fetch inquiries.' });
    }
};

module.exports = { createInquiry, getInquiries };
