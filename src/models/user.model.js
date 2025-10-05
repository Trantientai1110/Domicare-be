const db = require('../config/db');

// Lấy thông tin tài khoản theo ID
const getUserById = async (id) => {
    const sql = 'SELECT id, name, email, role FROM users WHERE id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
};

// Tìm account theo email
const getAccountByEmail = async (email) => {
  const sql = 'SELECT * FROM accounts WHERE email = ?';
  const [rows] = await db.execute(sql, [email]);
  return rows[0];
};

// Thêm tài khoản mới
const createAccount = async ({ name, email, password, role }) => {
  const sql = 'INSERT INTO accounts (name, email, password, role) VALUES (?, ?, ?, ?)';
  const [result] = await db.execute(sql, [name, email, password, role]);
  return result.insertId;
};

module.exports = {
  getUserById,
  getAccountByEmail,
  createAccount,
};