const express = require("express");
const router = express.Router();
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "patient") {
    return res.status(403).json({ error: "Only patients allowed" });
  }

  const { doctor_id, appointment_date, appointment_start, appointment_end, reason } = req.body;


  // 1️⃣ Get doctor's availability
  const doc = await pool.query(
    "SELECT available_start, available_end FROM doctors WHERE id=$1",
    [doctor_id]
  );

  if (doc.rows.length === 0)
    return res.status(400).json({ error: "Doctor not found" });

  const available = doc.rows[0];

  if (!available.available_start || !available.available_end)
    return res.status(400).json({ error: "Doctor availability not set" });

  // 2️⃣ Prevent weird cases like 12:30 → 01:30
  if (appointment_end <= appointment_start)
    return res.status(400).json({ error: "End time must be after start time" });

  // 3️⃣ Strict window enforcement
 // Strict availability check using SQL TIME comparison
const validTime = await pool.query(
  `SELECT 1 FROM doctors
   WHERE id=$1
   AND $2::time >= available_start
   AND $3::time <= available_end`,
  [doctor_id, appointment_start, appointment_end]
);

if (validTime.rowCount === 0) {
  return res.status(400).json({ error: "Doctor not available in this time window" });
}


  // 4️⃣ Overlap check
  const conflict = await pool.query(
    `SELECT * FROM appointments 
     WHERE doctor_id = $1
     AND appointment_date = $2
     AND status != 'rejected'
     AND NOT (
        appointment_end <= $3
        OR
        appointment_start >= $4
     )`,
    [doctor_id, appointment_date, appointment_start, appointment_end]
  );

  if (conflict.rows.length > 0) {
    return res.status(400).json({ error: "Doctor not available in this time range" });
  }

  // 5️⃣ Insert appointment
  await pool.query(
    "INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_start, appointment_end, reason, status) VALUES ($1,$2,$3,$4,$5,$6,$7)",
[
 req.user.id,
 doctor_id,
 appointment_date,
 appointment_start,
 appointment_end,
 reason,
 "pending"
]

  );

  res.json({ message: "Appointment requested successfully" });
});



module.exports = router;
