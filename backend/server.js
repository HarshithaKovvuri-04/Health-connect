require("dotenv").config();   // MUST BE FIRST

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ---------- TEST ROUTES ----------
app.get("/", (req, res) => {
  res.send("Backend running");
});

// DEBUG ROUTE
app.get("/check-secret", (req, res) => {
  res.send("SECRET = " + process.env.JWT_SECRET);
});

// ---------- DATABASE ----------
const pool = require("./db");

app.get("/test-db", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows);
});

// ---------- ROUTES ----------

// Auth
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Patient View Doctors
const doctorRoutes = require("./routes/doctorRoutes");
app.use("/api/doctors", doctorRoutes);

// Patient Book Appointment
const appointmentRoutes = require("./routes/appointmentRoutes");
app.use("/api/appointments", appointmentRoutes);

// Doctor View & Approve Appointments
const doctorAppointmentRoutes = require("./routes/doctorAppointmentRoutes");
app.use("/api/doctor/appointments", doctorAppointmentRoutes);

// Patient View Their Appointments
const patientAppointmentRoutes = require("./routes/patientAppointmentRoutes");
app.use("/api/patient/appointments", patientAppointmentRoutes);


const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedback", feedbackRoutes);


const doctorProfileRoutes = require("./routes/doctorProfileRoutes");
app.use("/api/doctor/profile", doctorProfileRoutes);



const remedyRoutes = require("./routes/remedyRoutes");
app.use("/api/remedies", remedyRoutes);



const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);


// ---------- START SERVER ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
