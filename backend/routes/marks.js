const express = require('express');
const Marks = require('../models/Marks');
const router = express.Router();
const mongoose = require('mongoose');

// Add new marks
router.post('/', async (req, res) => {
  try {
    const newMarks = new Marks(req.body);
    await newMarks.save();
    res.json(newMarks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add marks' });
  }
});

// Get all marks
router.get('/', async (req, res) => {
  try {
    const allMarks = await Marks.find();
    res.json(allMarks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch marks' });
  }
});

router.get('/:studentId', async (req, res) => {
  try {
    const id = new mongoose.Types.ObjectId(req.params.studentId);
    const marks = await Marks.findOne({ studentId: id });

    if (!marks) return res.status(404).json({ message: 'No marks found' });
    res.json(marks);
  } catch (err) {
    console.error("❌ Failed to get marks:", err);
    res.status(500).json({ error: 'Failed to get marks' });
  }
});


module.exports = router;

