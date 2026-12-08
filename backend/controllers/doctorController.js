const Doctor = require('../models/Doctor');
const { cache, DOCTORS_CACHE_KEY } = require('../config/cache');

async function getDoctors(_req, res, next) {
  try {
    const cachedDoctors = cache.get(DOCTORS_CACHE_KEY);
    if (cachedDoctors) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        doctors: cachedDoctors,
      });
    }

    const doctors = await Doctor.find().sort({ name: 1 }).lean();
    cache.set(DOCTORS_CACHE_KEY, doctors);
    res.set('X-Cache', 'MISS');

    return res.status(200).json({
      success: true,
      doctors,
    });
  } catch (err) {
    return next(err);
  }
}

async function updateDoctorAvailability(req, res, next) {
  try {
    const rawAvailability =
      typeof req.body?.isAvailable === 'boolean'
        ? req.body.isAvailable
        : typeof req.body?.available === 'boolean'
          ? req.body.available
          : null;

    if (rawAvailability === null) {
      return res.status(400).json({
        success: false,
        message: 'isAvailable must be a boolean value',
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { isAvailable: rawAvailability },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
      });
    }

    cache.del(DOCTORS_CACHE_KEY);

    return res.status(200).json({
      success: true,
      doctor,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getDoctors,
  updateDoctorAvailability,
};
