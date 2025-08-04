const express = require('express');
const Fees = require('../models/Fees'); 
const router = express.Router();

// Add new fees entry
router.post('/', async (req, res) => {
  try {
    const newFees = new Fees(req.body);
    await newFees.save();
    res.json(newFees);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add fees' });
  }
});

// Get all fees
router.get('/', async (req, res) => {
  try {
    const allFees = await Fees.find();
    res.json(allFees);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch fees' });
  }
});

// Get fees by studentId
router.get('/:studentId', async (req, res) => {
  try {
    const fees = await Fees.findOne({ studentId: req.params.studentId });
    if (!fees) return res.status(404).json({ message: 'No fees record found for this student' });
    res.json(fees);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get student fees' });
  }
});

module.exports = router;

