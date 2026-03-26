const express = require("express");
const router = express.Router();
const pool = require("../db");
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// ---------- GET Pending Doctors ----------
router.get("/pending-doctors", auth, adminOnly, async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM doctors WHERE is_approved = false"
  );
  res.json(result.rows);
});

// ---------- APPROVE Doctor ----------
router.put("/approve-doctor/:id", auth, adminOnly, async (req, res) => {
  await pool.query(
    "UPDATE doctors SET is_approved = true WHERE id = $1",
    [req.params.id]
  );
  res.json({ message: "Doctor Approved" });
});

// ---------- SUSPEND USER ----------
router.put("/suspend-user/:id", auth, adminOnly, async (req, res) => {
  await pool.query(
    "UPDATE users SET is_active = false WHERE id = $1",
    [req.params.id]
  );
  res.json({ message: "User Suspended" });
});

// ---------- ACTIVATE USER ----------
router.put("/activate-user/:id", auth, adminOnly, async (req, res) => {
  await pool.query(
    "UPDATE users SET is_active = true WHERE id = $1",
    [req.params.id]
  );
  res.json({ message: "User Activated" });
});

// ---------- BASIC REPORTS ----------
router.get("/stats", auth, adminOnly, async (req, res) => {
  const users = await pool.query("SELECT COUNT(*) FROM users");
  const doctors = await pool.query("SELECT COUNT(*) FROM doctors WHERE is_approved=true");
  const pendingDoctors = await pool.query("SELECT COUNT(*) FROM doctors WHERE is_approved=false");
  const appointments = await pool.query("SELECT COUNT(*) FROM appointments");

  res.json({
    total_users: users.rows[0].count,
    approved_doctors: doctors.rows[0].count,
    pending_doctors: pendingDoctors.rows[0].count,
    total_appointments: appointments.rows[0].count
  });
});

module.exports = router;
