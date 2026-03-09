const nodemailer = require('nodemailer');

const sendEmail = async ({ name, phone, email, course, message }) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // 1. Send notification to the Admin
        const adminMailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: 'New Inquiry - EduReach Academy',
            html: `
                <h3>New Inquiry Details:</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Course:</strong> ${course || 'N/A'}</p>
                <p><strong>Message:</strong> ${message || 'N/A'}</p>
                <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            `
        };

        // 2. Send auto-responder to the User's entered email
        const userMailOptions = {
            from: process.env.EMAIL_USER,
            to: email, // Send to the entered email address
            subject: `Thank you for your inquiry, ${name}! - EduReach Academy`,
            html: `
                <h3>Hello ${name},</h3>
                <p>Thank you for reaching out to EduReach Academy! We have successfully received your inquiry.</p>
                <p>Our admissions team will review your message and get back to you shortly.</p>
                <br>
                <p><strong>Here is a copy of your submission:</strong></p>
                <p><strong>Course Interested In:</strong> ${course || 'N/A'}</p>
                <p><strong>Message:</strong> ${message || 'N/A'}</p>
                <br>
                <p>Best regards,</p>
                <p><strong>The EduReach Academy Team</strong></p>
            `
        };

        const adminInfo = await transporter.sendMail(adminMailOptions);
        const userInfo = await transporter.sendMail(userMailOptions);
        console.log('Emails successfully sent to both admin and user.');
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

module.exports = sendEmail;
