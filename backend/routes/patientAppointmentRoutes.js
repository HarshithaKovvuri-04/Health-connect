const express = require("express");
const router = express.Router();
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, async (req, res) => {
  if (req.user.role !== "patient") {
    return res.status(403).json({ error: "Only patients allowed" });
  }

  const result = await pool.query(
    `SELECT a.*, d.name as doctor_name
     FROM appointments a
     JOIN doctors d ON a.doctor_id = d.id
     WHERE a.patient_id = $1`,
    [req.user.id]
  );

  res.json(result.rows);
});

module.exports = router;
