const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
    },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
      trim: true,
    },
    experience: {
      type: Number,
      default: 5,
      min: 0,
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    reviews: {
      type: Number,
      default: 100,
      min: 0,
    },
    clinic: {
      type: String,
      default: 'MediSlot Main Clinic',
      trim: true,
    },
    image: {
      type: String,
      default: '/images/doctor-1.png',
    },
    fees: {
      'in-person': {
        type: Number,
        required: [true, 'In-person consultation fee is required'],
        min: 0,
      },
      video: {
        type: Number,
        required: [true, 'Video consultation fee is required'],
        min: 0,
      },
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Doctor', doctorSchema);
