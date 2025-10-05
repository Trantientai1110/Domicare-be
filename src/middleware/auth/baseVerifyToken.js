const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "11102003";

const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return { valid: true, decoded };
  } catch (error) {
    return { valid: false, error: error.message };
  }
};

module.exports = { verifyToken };
