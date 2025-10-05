const { pool } = require('../config/db');
const { handleServerError, handleSuccess, handleNotFound } = require('../utils/responseHandler');

// Lấy tất cả phương thức thanh toán
exports.getAllPayMethods = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM pay_methods WHERE is_active = TRUE');
    handleSuccess(res, rows);
  } catch (error) {
    handleServerError(res, error);
  }
};

// Tạo phương thức thanh toán mới
exports.createPayMethod = async (req, res) => {
  const { name, description } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO pay_methods (name, description) VALUES (?, ?)',
      [name, description]
    );
    handleSuccess(res, { id: result.insertId, name, description });
  } catch (error) {
    handleServerError(res, error);
  }
};

// Cập nhật phương thức thanh toán
exports.updatePayMethod = async (req, res) => {
  const { id } = req.params;
  const { name, description, is_active } = req.body;
  try {
    const [result] = await pool.execute(
      'UPDATE pay_methods SET name = ?, description = ?, is_active = ? WHERE id = ?',
      [name, description, is_active, id]
    );
    if (result.affectedRows === 0) return handleNotFound(res, 'Phương thức thanh toán không tồn tại');
    handleSuccess(res, { id, name, description, is_active });
  } catch (error) {
    handleServerError(res, error);
  }
};

// Xóa phương thức thanh toán (mềm)
exports.deletePayMethod = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.execute(
      'UPDATE pay_methods SET is_active = FALSE WHERE id = ?',
      [id]
    );
    if (result.affectedRows === 0) return handleNotFound(res, 'Phương thức thanh toán không tồn tại');
    handleSuccess(res, { id, message: 'Đã vô hiệu hóa phương thức thanh toán' });
  } catch (error) {
    handleServerError(res, error);
  }
};
