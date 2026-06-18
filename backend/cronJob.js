const cron = require('node-cron');
const db = require('./db');
const { sendReminderEmail } = require('./emailService');

function startCronJob() {

    // Runs every day at 9:00 AM
    cron.schedule('0 9 * * *', async () => {
        console.log('⏰ Running post-consultation email reminder job...');

        // SQL Query to find appointments that were exactly 3 days ago
        // and email not yet sent
        const query = `
            SELECT 
                appointments.id AS appointment_id,
                users.name AS patient_name,
                users.email AS patient_email,
                appointments.appointment_date,
                appointments.status
            FROM appointments
            JOIN users ON appointments.patient_id = users.id
            WHERE 
                appointments.status = 'confirmed'
                AND DATE(appointments.appointment_date) = DATE(NOW() - INTERVAL 3 DAY)
                AND appointments.reminder_sent = 0
        `;

        db.query(query, async (err, results) => {
            if (err) {
                console.error('❌ Database error in cron job:', err.message);
                return;
            }

            if (results.length === 0) {
                console.log('📭 No reminders to send today.');
                return;
            }

            console.log(`📬 Found ${results.length} patient(s) to remind.`);

            // Loop through each patient and send email
            for (const patient of results) {
                const emailSent = await sendReminderEmail(
                    patient.patient_email,
                    patient.patient_name
                );

                // If email sent successfully, mark reminder_sent = 1
                if (emailSent) {
                    db.query(
                        'UPDATE appointments SET reminder_sent = 1 WHERE id = ?',
                        [patient.appointment_id],
                        (updateErr) => {
                            if (updateErr) {
                                console.error('❌ Failed to update reminder_sent:', updateErr.message);
                            } else {
                                console.log(`✅ Marked reminder sent for appointment ID: ${patient.appointment_id}`);
                            }
                        }
                    );
                }
            }
        });
    });

    console.log('✅ Cron job started — Reminders will run daily at 9:00 AM');
}

module.exports = { startCronJob };