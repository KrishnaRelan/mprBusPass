const mongoose = require('mongoose');

const passTypeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    durationDays: {
      type: Number,
      required: true,
    },
    basePrice: {
      type: Number,
      required: true,
    },
    isStudentOnly: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PassType', passTypeSchema);

