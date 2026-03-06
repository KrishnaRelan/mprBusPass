const mongoose = require('mongoose');

const passSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    route: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Route',
      required: true,
    },
    passType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PassType',
      required: true,
    },
    passNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    qrDataUrl: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'EXPIRED', 'CANCELLED'],
      default: 'ACTIVE',
    },
    isStudent: {
      type: Boolean,
      default: false,
    },
    discountPercent: {
      type: Number,
      default: 0,
    },
    finalPrice: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pass', passSchema);

