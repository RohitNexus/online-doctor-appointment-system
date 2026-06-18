const nodemailer = require('nodemailer');
require('dotenv').config({ path: './backend/.env' });

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

async function sendReminderEmail(patientEmail, patientName) {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: patientEmail,
            subject: 'How are you feeling after your appointment?',
            text: `Hi ${patientName},\n\nIt's been a few days since your appointment. We just wanted to check in and see how you're feeling. If you have any concerns, please don't hesitate to book a follow-up.\n\nTake care,\nYour Healthcare Team`
        };

        await transporter.sendMail(mailOptions);
        console.log(`✅ Reminder email sent to ${patientEmail}`);
        return true;
    } catch (error) {
        console.error(`❌ Failed to send email to ${patientEmail}:`, error.message);
        return false;
    }
}

module.exports = { sendReminderEmail };