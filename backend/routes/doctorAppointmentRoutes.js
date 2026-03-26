const express = require("express");
const router = express.Router();
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "doctor") {
    return res.status(403).json({ error: "Only doctors allowed" });
  }

  // 1️⃣ Find doctor profile using user_id
  const doctorResult = await pool.query(
    "SELECT id FROM doctors WHERE user_id = $1",
    [req.user.id]
  );

  if (doctorResult.rows.length === 0) {
    return res.status(400).json({ error: "Doctor profile not found" });
  }

  const doctorId = doctorResult.rows[0].id;

  // 2️⃣ Get appointments using doctor.id
  const appointments = await pool.query(
    "SELECT * FROM appointments WHERE doctor_id = $1",
    [doctorId]
  );

  res.json(appointments.rows);
});


router.put("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "doctor") {
    return res.status(403).json({ error: "Only doctors allowed" });
  }

  const appointmentId = req.params.id;
  const { status } = req.body;

  // 1️⃣ Get doctor id
  const doc = await pool.query(
    "SELECT id FROM doctors WHERE user_id=$1",
    [req.user.id]
  );
  const doctorId = doc.rows[0].id;

  // 2️⃣ Get appointment details being approved
  const appt = await pool.query(
    "SELECT * FROM appointments WHERE id=$1",
    [appointmentId]
  );

  if (appt.rows.length === 0)
    return res.status(400).json({ error: "Appointment not found" });

  const a = appt.rows[0];

  // 3️⃣ If approving → check overlapping against already approved ones
  if (status === "approved") {
    const conflict = await pool.query(
      `SELECT * FROM appointments
       WHERE doctor_id=$1
       AND appointment_date=$2
       AND status='approved'
       AND NOT (
          appointment_end <= $3
          OR
          appointment_start >= $4
       )
       AND id != $5`,
      [doctorId, a.appointment_date, a.appointment_start, a.appointment_end, appointmentId]
    );

    if (conflict.rows.length > 0) {
      return res.status(400).json({ error: "Cannot approve. Overlapping appointment exists" });
    }
  }

  // 4️⃣ Approve / Reject
  await pool.query(
    "UPDATE appointments SET status=$1 WHERE id=$2",
    [status, appointmentId]
  );

  res.json({ message: "Status updated" });
});


module.exports = router;
