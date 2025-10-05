const db = require('../config/database');

// Lấy admin theo email
const getAdminByEmail = async (email) => {
  const sql = 'SELECT * FROM admins WHERE email = ?';
  const [rows] = await db.execute(sql, [email]);
  return rows[0];
};

// Tạo admin mới
const createAdmin = async ({ name, email, password }) => {
  const sql = 'INSERT INTO admins (name, email, password) VALUES (?, ?, ?)';
  const [result] = await db.execute(sql, [name, email, password]);
  return result.insertId;
};

module.exports = {
  getAdminByEmail,
  createAdmin,
};
