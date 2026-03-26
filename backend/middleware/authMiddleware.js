const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  console.log("RAW HEADER =", authHeader);
  console.log("TOKEN =", token);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("DECODED =", decoded);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT ERROR =", err.message);
    return res.status(403).json({ error: "Invalid token" });
  }

};
