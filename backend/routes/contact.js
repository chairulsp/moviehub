// ============================================
// backend/routes/contact.js
// ============================================
const express = require('express');
const pool = require('../config/database');
const nodemailer = require('nodemailer');
const router = express.Router();

// Send contact message
router.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Save to database
        await pool.execute(
            'INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject, message]
        );

        // Send email notification (optional)
        if (process.env.SMTP_HOST) {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: process.env.SMTP_PORT,
                secure: true,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                }
            });

            await transporter.sendMail({
                from: `"${name}" <${email}>`,
                to: process.env.CONTACT_EMAIL,
                subject: `Contact Form: ${subject}`,
                html: `
                    <h3>New Contact Message</h3>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Subject:</strong> ${subject}</p>
                    <p><strong>Message:</strong></p>
                    <p>${message}</p>
                `
            });
        }

        res.json({ 
            success: true, 
            message: 'Pesan berhasil dikirim. Kami akan menghubungi Anda segera.' 
        });
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

module.exports = router;