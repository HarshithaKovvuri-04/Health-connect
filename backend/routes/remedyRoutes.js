const express = require("express");
const router = express.Router();
const pool = require("../db");
const auth = require("../middleware/authMiddleware");

// Doctor Add Remedy
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "doctor")
    return res.status(403).json({ error: "Only doctors allowed" });

  const { title, description } = req.body;

  const doc = await pool.query(
    "SELECT id FROM doctors WHERE user_id=$1",
    [req.user.id]
  );
  const doctorId = doc.rows[0].id;

  await pool.query(
    "INSERT INTO remedies (doctor_id, title, description) VALUES ($1,$2,$3)",
    [doctorId, title, description]
  );

  await pool.query(
    "UPDATE doctors SET credits = credits + 10 WHERE id=$1",
    [doctorId]
  );

  res.json({ message: "Remedy Added +10 Credits" });
});

// Get all remedies (patients)
router.get("/", async (req, res) => {
  const result = await pool.query(
    `SELECT r.*, d.name AS doctor_name
     FROM remedies r 
     JOIN doctors d ON d.id = r.doctor_id
     ORDER BY r.created_at DESC`
  );

  res.json(result.rows);
});

module.exports = router;
