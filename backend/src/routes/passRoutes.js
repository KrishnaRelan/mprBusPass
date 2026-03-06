const express = require('express');
const QRCode = require('qrcode');
const Pass = require('../models/Pass');
const Route = require('../models/Route');
const PassType = require('../models/PassType');
const { auth } = require('../middleware/auth');

const router = express.Router();

const getStudentDiscountPercent = () => {
  const value = process.env.STUDENT_DISCOUNT_PERCENT;
  const num = value ? Number(value) : 30;
  if (Number.isNaN(num) || num < 0 || num > 100) {
    return 30;
  }
  return num;
};

const calculatePassPrice = (basePrice, isStudent) => {
  let finalPrice = basePrice;
  let discountPercent = 0;

  if (isStudent) {
    discountPercent = getStudentDiscountPercent();
    finalPrice = Math.round(basePrice * (1 - discountPercent / 100));
  }

  return { finalPrice, discountPercent };
};

// Quote: calculate fare before confirming
router.post('/quote', auth, async (req, res) => {
  try {
    const { routeId, passTypeId, startDate } = req.body;
    if (!routeId || !passTypeId || !startDate) {
      return res
        .status(400)
        .json({ message: 'routeId, passTypeId and startDate are required' });
    }

    const route = await Route.findById(routeId);
    const passType = await PassType.findById(passTypeId);

    if (!route || !passType) {
      return res.status(404).json({ message: 'Route or pass type not found' });
    }

    const isStudent = !!req.user.isStudent;
    const { finalPrice, discountPercent } = calculatePassPrice(
      passType.basePrice,
      isStudent
    );

    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + passType.durationDays);

    res.json({
      route,
      passType,
      isStudent,
      finalPrice,
      discountPercent,
      startDate: start,
      endDate: end,
    });
  } catch (error) {
    console.error('Quote error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create pass (no real payment, just confirmation)
router.post('/', auth, async (req, res) => {
  try {
    const { routeId, passTypeId, startDate } = req.body;
    if (!routeId || !passTypeId || !startDate) {
      return res
        .status(400)
        .json({ message: 'routeId, passTypeId and startDate are required' });
    }

    const route = await Route.findById(routeId);
    const passType = await PassType.findById(passTypeId);

    if (!route || !passType) {
      return res.status(404).json({ message: 'Route or pass type not found' });
    }

    const isStudent = !!req.user.isStudent;
    const { finalPrice, discountPercent } = calculatePassPrice(
      passType.basePrice,
      isStudent
    );

    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + passType.durationDays);

    const passNumber = `PASS-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const qrData = `BUS_PASS|${passNumber}|${req.user._id}|${route._id}|${start.toISOString()}|${end.toISOString()}`;
    const qrDataUrl = await QRCode.toDataURL(qrData);

    const pass = await Pass.create({
      user: req.user._id,
      route: route._id,
      passType: passType._id,
      passNumber,
      qrDataUrl,
      startDate: start,
      endDate: end,
      isStudent,
      discountPercent,
      finalPrice,
    });

    res.status(201).json(pass);
  } catch (error) {
    console.error('Create pass error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Renew pass
router.post('/:id/renew', auth, async (req, res) => {
  try {
    const pass = await Pass.findById(req.params.id).populate('passType route');
    if (!pass) {
      return res.status(404).json({ message: 'Pass not found' });
    }
    if (String(pass.user) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed to renew this pass' });
    }

    const baseDate =
      pass.endDate > new Date() ? new Date(pass.endDate) : new Date();
    const newEnd = new Date(baseDate);
    newEnd.setDate(newEnd.getDate() + pass.passType.durationDays);

    const isStudent = !!req.user.isStudent;
    const { finalPrice, discountPercent } = calculatePassPrice(
      pass.passType.basePrice,
      isStudent
    );

    const passNumber = `PASS-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const qrData = `BUS_PASS|${passNumber}|${req.user._id}|${pass.route._id}|${baseDate.toISOString()}|${newEnd.toISOString()}`;
    const qrDataUrl = await QRCode.toDataURL(qrData);

    pass.passNumber = passNumber;
    pass.qrDataUrl = qrDataUrl;
    pass.startDate = baseDate;
    pass.endDate = newEnd;
    pass.status = 'ACTIVE';
    pass.isStudent = isStudent;
    pass.discountPercent = discountPercent;
    pass.finalPrice = finalPrice;

    await pass.save();

    res.json(pass);
  } catch (error) {
    console.error('Renew pass error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel pass
router.post('/:id/cancel', auth, async (req, res) => {
  try {
    const pass = await Pass.findById(req.params.id);
    if (!pass) {
      return res.status(404).json({ message: 'Pass not found' });
    }
    if (String(pass.user) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not allowed to cancel this pass' });
    }

    pass.status = 'CANCELLED';
    await pass.save();

    res.json({ message: 'Pass cancelled', pass });
  } catch (error) {
    console.error('Cancel pass error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// My passes
router.get('/my', auth, async (req, res) => {
  try {
    const passes = await Pass.find({ user: req.user._id })
      .populate('route passType')
      .sort({ createdAt: -1 });
    res.json(passes);
  } catch (error) {
    console.error('My passes error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single pass
router.get('/:id', auth, async (req, res) => {
  try {
    const pass = await Pass.findById(req.params.id).populate('route passType user');
    if (!pass) {
      return res.status(404).json({ message: 'Pass not found' });
    }
    if (
      String(pass.user._id) !== String(req.user._id) &&
      req.user.role !== 'ADMIN'
    ) {
      return res.status(403).json({ message: 'Not allowed to view this pass' });
    }

    res.json(pass);
  } catch (error) {
    console.error('Get pass error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

