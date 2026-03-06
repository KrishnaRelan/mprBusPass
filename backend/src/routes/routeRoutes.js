const express = require('express');
const Route = require('../models/Route');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Public: list routes
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    const query = { isActive: true };

    if (search) {
      query.$or = [
        { origin: new RegExp(search, 'i') },
        { destination: new RegExp(search, 'i') },
        { routeCode: new RegExp(search, 'i') },
      ];
    }

    const routes = await Route.find(query).sort({ routeCode: 1 });
    res.json(routes);
  } catch (error) {
    console.error('List routes error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: create route
router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const { routeCode, origin, destination, via, description } = req.body;
    if (!routeCode || !origin || !destination) {
      return res.status(400).json({ message: 'routeCode, origin and destination are required' });
    }

    const existing = await Route.findOne({ routeCode });
    if (existing) {
      return res.status(400).json({ message: 'Route code already exists' });
    }

    const route = await Route.create({
      routeCode,
      origin,
      destination,
      via,
      description,
    });

    res.status(201).json(route);
  } catch (error) {
    console.error('Create route error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: update route
router.put('/:id', auth, adminOnly, async (req, res) => {
  try {
    const route = await Route.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!route) {
      return res.status(404).json({ message: 'Route not found' });
    }
    res.json(route);
  } catch (error) {
    console.error('Update route error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

