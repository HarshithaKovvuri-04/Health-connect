const express = require("express");
const router = express.Router();
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

// Get doctor profile
router.get("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "doctor")
    return res.status(403).json({ error: "Only doctors allowed" });

  const result = await pool.query(
    "SELECT * FROM doctors WHERE user_id=$1",
    [req.user.id]
  );

  res.json(result.rows[0]);
});

// Update profile
router.put("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "doctor")
    return res.status(403).json({ error: "Only doctors allowed" });

  const { specialization, experience, description, available_start, available_end } = req.body;

  await pool.query(
    `UPDATE doctors 
     SET specialization=$1, experience=$2, description=$3, available_start=$4, available_end=$5 
     WHERE user_id=$6`,
    [specialization, experience, description, available_start, available_end, req.user.id]
  );

  res.json({ message: "Profile updated successfully" });
});

module.exports = router;
