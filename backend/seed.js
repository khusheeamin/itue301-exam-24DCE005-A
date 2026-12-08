const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const Doctor = require('./models/Doctor');

const SEED_DOCTORS = [
  {
    name: 'Dr. Ananya Rao',
    specialization: 'Cardiologist',
    experience: 14,
    rating: 4.9,
    reviews: 312,
    clinic: 'MediSlot Heart Center',
    image: '/images/doctor-1.png',
    fees: { 'in-person': 120, video: 90 },
    isAvailable: true,
  },
  {
    name: 'Dr. Marcus Bennett',
    specialization: 'Dermatologist',
    experience: 9,
    rating: 4.8,
    reviews: 204,
    clinic: 'Downtown Skin Clinic',
    image: '/images/doctor-2.png',
    fees: { 'in-person': 95, video: 70 },
    isAvailable: true,
  },
  {
    name: 'Dr. Kenji Watanabe',
    specialization: 'Pediatrician',
    experience: 22,
    rating: 4.9,
    reviews: 451,
    clinic: "Riverside Children's Care",
    image: '/images/doctor-3.png',
    fees: { 'in-person': 80, video: 60 },
    isAvailable: true,
  },
  {
    name: 'Dr. Elena Morales',
    specialization: 'Neurologist',
    experience: 11,
    rating: 4.7,
    reviews: 178,
    clinic: 'Northside Neuro Institute',
    image: '/images/doctor-4.png',
    fees: { 'in-person': 140, video: 110 },
    isAvailable: false,
  },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is required to seed doctors');
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding');

  for (const doc of SEED_DOCTORS) {
    await Doctor.findOneAndUpdate(
      { name: doc.name, specialization: doc.specialization },
      { $set: doc },
      { upsert: true, new: true }
    );
  }

  console.log(`Seeded ${SEED_DOCTORS.length} doctors (including 1 unavailable doctor)`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
