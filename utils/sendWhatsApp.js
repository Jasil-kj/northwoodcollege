const twilio = require('twilio');

const sendWhatsApp = async ({ name, phone, email, course, message }) => {
    try {
        const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

        const msg = `New Inquiry - EduReach Academy!\n` +
            `Name: ${name}\n` +
            `Phone: ${phone || 'N/A'}\n` +
            `Email: ${email}\n` +
            `Course: ${course || 'N/A'}\n` +
            `Message: ${message || 'N/A'}`;

        const response = await client.messages.create({
            body: msg,
            from: 'whatsapp:+14155238886', // Twilio sandbox number
            to: `whatsapp:${process.env.ADMIN_WHATSAPP}`
        });

        console.log('WhatsApp sent:', response.sid);
        return true;
    } catch (error) {
        console.error('Error sending WhatsApp:', error);
        return false;
    }
};

module.exports = sendWhatsApp;
