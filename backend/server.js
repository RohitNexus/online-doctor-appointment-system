const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const doctorRoutes = require('./routes/doctors');
const appointmentRoutes = require('./routes/appointments');
const adminRoutes = require('./routes/admin');

app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/admin', adminRoutes);

// Start cron job for email reminders
const { startCronJob } = require('./cronJob');
startCronJob();

const PORT = process.env.PORT || 5000;


app.get('/test-email', async (req, res) => {
    const { sendReminderEmail } = require('./emailService');

    const result = await sendReminderEmail(
        'rohitpalsande6@gmail.com',
        'Test Patient'
    );

    res.json({
        success: result,
        message: result ? 'Email sent!' : 'Email failed!'
    });
});
app.get('/check', (req, res) => {
    res.send("Working");
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


