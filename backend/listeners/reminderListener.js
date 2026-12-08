const appointmentEvents = require('../events/appointmentEvents');

let registered = false;

function registerReminderListener() {
  if (registered) return;
  registered = true;

  appointmentEvents.on('appointment-booked', async (payload) => {
    try {
      const { appointmentNo, doctorName, date, timeSlot } = payload || {};
      console.log(
        `[REMINDER] start ${new Date().toISOString()} | Appointment #${appointmentNo} with ${doctorName} on ${date} at ${timeSlot}`
      );

      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log(
        `[REMINDER] done ${new Date().toISOString()} | SMS reminder sent for Appointment #${appointmentNo}`
      );
    } catch (error) {
      console.error(`[REMINDER] error ${new Date().toISOString()}:`, error.message);
    }
  });
}

module.exports = registerReminderListener;
