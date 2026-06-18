const express = require('express');
const router = express.Router();
const db = require('../db');

// GET ALL PATIENTS
router.get('/patients', (req, res) => {
    db.query(
        "SELECT id, name, email, created_at FROM users WHERE role = 'patient'",
        (err, results) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            res.json(results);
        }
    );
});

// GET ALL DOCTORS
router.get('/doctors', (req, res) => {
    const query = `
        SELECT doctors.id, users.name, users.email,
        doctors.specialization, doctors.phone,
        doctors.experience, doctors.fees
        FROM doctors
        JOIN users ON doctors.user_id = users.id
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(results);
    });
});

// GET ALL APPOINTMENTS
router.get('/appointments', (req, res) => {
    const query = `
        SELECT appointments.id,
        p.name AS patient_name,
        d.name AS doctor_name,
        doctors.specialization,
        appointments.appointment_date,
        appointments.appointment_time,
        appointments.status
        FROM appointments
        JOIN users p ON appointments.patient_id = p.id
        JOIN doctors ON appointments.doctor_id = doctors.id
        JOIN users d ON doctors.user_id = d.id
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(results);
    });
});

// GET DASHBOARD COUNTS
router.get('/dashboard', (req, res) => {
    const totalDoctors = 'SELECT COUNT(*) AS total FROM doctors';
    const totalPatients = "SELECT COUNT(*) AS total FROM users WHERE role = 'patient'";
    const totalAppointments = 'SELECT COUNT(*) AS total FROM appointments';
    const todayAppointments = "SELECT COUNT(*) AS total FROM appointments WHERE appointment_date = CURDATE()";

    db.query(totalDoctors, (err, doctors) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        db.query(totalPatients, (err, patients) => {
            if (err) return res.status(500).json({ message: 'Database error' });
            db.query(totalAppointments, (err, appointments) => {
                if (err) return res.status(500).json({ message: 'Database error' });
                db.query(todayAppointments, (err, today) => {
                    if (err) return res.status(500).json({ message: 'Database error' });
                    res.json({
                        totalDoctors: doctors[0].total,
                        totalPatients: patients[0].total,
                        totalAppointments: appointments[0].total,
                        todayAppointments: today[0].total
                    });
                });
            });
        });
    });
});

// DELETE DOCTOR
router.delete('/doctor/:id', (req, res) => {
    db.query('DELETE FROM doctors WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ message: 'Delete failed' });
        res.json({ message: 'Doctor deleted successfully' });
    });
});

// DELETE PATIENT
router.delete('/patient/:id', (req, res) => {
    db.query("DELETE FROM users WHERE id = ? AND role = 'patient'", [req.params.id], (err) => {
        if (err) return res.status(500).json({ message: 'Delete failed' });
        res.json({ message: 'Patient deleted successfully' });
    });
});

module.exports = router;