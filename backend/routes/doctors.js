const express = require('express');
const router = express.Router();
const db = require('../db');

// GET ALL DOCTORS
router.get('/', (req, res) => {
    const query = `
        SELECT doctors.id, users.name, users.email, 
        doctors.specialization, doctors.phone, 
        doctors.experience, doctors.fees,doctors.address
        FROM doctors 
        JOIN users ON doctors.user_id = users.id
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json(results);
    });
});

// GET SINGLE DOCTOR
router.get('/:id', (req, res) => {
    const query = `
        SELECT doctors.id, users.name, users.email, 
        doctors.specialization, doctors.phone, 
        doctors.experience, doctors.fees,doctors.address
        FROM doctors 
        JOIN users ON doctors.user_id = users.id
        WHERE doctors.id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (results.length === 0) return res.status(404).json({ message: 'Doctor not found' });
        res.json(results[0]);
    });
});

// ADD DOCTOR PROFILE
router.post('/add', (req, res) => {
    const { user_id, specialization, phone, experience, fees, address } = req.body;
    db.query(
        'INSERT INTO doctors (user_id, specialization, phone, experience, fees, address) VALUES (?, ?, ?, ?, ?, ?)',
       [user_id, specialization, phone, experience, fees, address],
        (err, result) => {
            if (err) return res.status(500).json({ message: 'Failed to add doctor' });
            res.status(201).json({ message: 'Doctor added successfully' });
        }
    );
});

module.exports = router;