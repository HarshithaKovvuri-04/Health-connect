const express = require("express");
const router = express.Router();
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

// ================= Existing Routes =================

// Patient Submit Feedback
router.post("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "patient")
    return res.status(403).json({ error: "Only patients allowed" });

  const { appointment_id, rating, comment } = req.body;

  const result = await pool.query(
    "SELECT * FROM appointments WHERE id=$1 AND patient_id=$2 AND status='approved'",
    [appointment_id, req.user.id]
  );

  if (result.rows.length === 0)
    return res.status(400).json({ error: "Feedback not allowed" });

  const appt = result.rows[0];

  await pool.query(
    "INSERT INTO feedback (appointment_id, patient_id, doctor_id, rating, comment) VALUES ($1,$2,$3,$4,$5)",
    [appointment_id, req.user.id, appt.doctor_id, rating, comment]
  );

  res.json({ message: "Feedback submitted" });
});


// ================= ADD THESE BELOW =================


// 1️⃣ Patient Get Existing Feedback (for edit button check)
router.get("/patient/:appointmentId", authMiddleware, async (req, res) => {
  if (req.user.role !== "patient")
    return res.status(403).json({ error: "Only patients allowed" });

  const { appointmentId } = req.params;

  const fb = await pool.query(
    "SELECT * FROM feedback WHERE appointment_id = $1 AND patient_id = $2",
    [appointmentId, req.user.id]
  );

  if (fb.rows.length === 0)
    return res.json(null);

  res.json(fb.rows[0]);
});


// 2️⃣ Patient Update Existing Feedback
router.put("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "patient")
    return res.status(403).json({ error: "Only patients allowed" });

  const { appointment_id, rating, comment } = req.body;

  await pool.query(
    "UPDATE feedback SET rating=$1, comment=$2 WHERE appointment_id=$3 AND patient_id=$4",
    [rating, comment, appointment_id, req.user.id]
  );

  res.json({ message: "Feedback updated" });
});


// ================= Doctor Get Feedback =================
router.get("/doctor", authMiddleware, async (req, res) => {
  if (req.user.role !== "doctor")
    return res.status(403).json({ error: "Only doctors allowed" });

  const doc = await pool.query(
    "SELECT id FROM doctors WHERE user_id=$1",
    [req.user.id]
  );

  const doctorId = doc.rows[0].id;

  const fb = await pool.query(
    `SELECT f.*, u.name as patient_name
     FROM feedback f
     JOIN users u ON f.patient_id = u.id
     WHERE doctor_id=$1`,
    [doctorId]
  );

  res.json(fb.rows);
});

module.exports = router;
