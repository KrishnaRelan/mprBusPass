const express = require('express');
const PassType = require('../models/PassType');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Public: list pass types
router.get('/', async (req, res) => {
  try {
    const passTypes = await PassType.find().sort({ basePrice: 1 });
    res.json(passTypes);
  } catch (error) {
    console.error('List pass types error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: create pass type
router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const { name, durationDays, basePrice, isStudentOnly } = req.body;
    if (!name || !durationDays || !basePrice) {
      return res
        .status(400)
        .json({ message: 'name, durationDays and basePrice are required' });
    }

    const passType = await PassType.create({
      name,
      durationDays,
      basePrice,
      isStudentOnly,
    });

    res.status(201).json(passType);
  } catch (error) {
    console.error('Create pass type error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

