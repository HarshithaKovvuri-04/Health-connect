const pool = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into users table
    const result = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING id, email, role",
      [name, email, hashedPassword, role]
    );

    const user = result.rows[0];

    // ⭐ If role = doctor → also insert into doctors table
    if (role === "doctor") {
      await pool.query(
        "INSERT INTO doctors (name, specialization, experience, user_id) VALUES ($1,$2,$3,$4)",
        [name, "General", 1, user.id]
      );
    }

    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: "User already exists" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);

  if (result.rows.length === 0)
    return res.status(401).json({ error: "Invalid credentials" });

  const user = result.rows[0];

  // 🔍 DEBUG LOGS
  console.log("LOGIN EMAIL:", email);
  console.log("USER ROLE:", user.role);
  console.log("HASH IN DB:", user.password);

  const isMatch = await bcrypt.compare(password, user.password);

  console.log("PASSWORD MATCH RESULT:", isMatch);

  if (!isMatch)
    return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, role: user.role });
};
