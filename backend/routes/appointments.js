const express = require('express');
const router = express.Router();
const db = require('../db');

// BOOK APPOINTMENT
router.post('/book', (req, res) => {
    const { patient_id, doctor_id, appointment_date, appointment_time } = req.body;

    db.query(
        'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time) VALUES (?, ?, ?, ?)',
        [patient_id, doctor_id, appointment_date, appointment_time],
        (err, result) => {
            if (err) return res.status(500).json({ message: 'Booking failed' });
            res.status(201).json({ message: 'Appointment booked successfully' });
        }
    );
});

// GET APPOINTMENTS OF A PATIENT
router.get('/patient/:id', (req, res) => {
    const query = `
        SELECT appointments.id, users.name AS doctor_name,
        doctors.specialization, appointments.appointment_date,
        appointments.appointment_time, appointments.status
        FROM appointments
        JOIN doctors ON appointments.doctor_id = doctors.id
        JOIN users ON doctors.user_id = users.id
        WHERE appointments.patient_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(results);
    });
});

// GET APPOINTMENTS OF A DOCTOR
router.get('/doctor/:id', (req, res) => {
    const query = `
        SELECT appointments.id, users.name AS patient_name,
        appointments.appointment_date, appointments.appointment_time,
        appointments.status
        FROM appointments
        JOIN users ON appointments.patient_id = users.id
        WHERE appointments.doctor_id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(results);
    });
});

// UPDATE APPOINTMENT STATUS
router.put('/status/:id', (req, res) => {
    const { status } = req.body;
    db.query(
        'UPDATE appointments SET status = ? WHERE id = ?',
        [status, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ message: 'Update failed' });
            res.json({ message: 'Appointment status updated' });
        }
    );
});

// CANCEL APPOINTMENT
router.delete('/cancel/:id', (req, res) => {
    db.query(
        'DELETE FROM appointments WHERE id = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ message: 'Cancellation failed' });
            res.json({ message: 'Appointment cancelled successfully' });
        }
    );
});

module.exports = router;