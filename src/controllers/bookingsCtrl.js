const { pool } = require("../config/db");
const {
  handleSuccess,
  handleServerError,
  handleNotFound,
} = require("../utils/responseHandler");

// Lấy tất cả đơn hàng
const getAllBookings = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT b.*, u.full_name as customer_name 
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      ORDER BY b.created_at DESC
    `);
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Lấy đơn hàng theo ID
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      `SELECT b.*, u.full_name as customer_name 
       FROM bookings b 
       JOIN users u ON b.user_id = u.id 
       WHERE b.id = ?`,
      [id]
    );
    if (rows.length === 0)
      return handleNotFound(res, "Không tìm thấy đơn hàng");
    handleSuccess(res, rows[0]);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Tạo đơn hàng mới
const createBooking = async (req, res) => {
  try {
    const { user_id, total_price, payment_method_id, status } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO bookings (user_id, total_price, payment_method_id, status) VALUES (?, ?, ?, ?)`,
      [user_id, total_price, payment_method_id, status || "pending"]
    );

    handleSuccess(res, {
      id: result.insertId,
      message: "Tạo đơn hàng thành công",
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

// Cập nhật trạng thái đơn hàng
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const [result] = await pool.execute(
      `UPDATE bookings SET status = ? WHERE id = ?`,
      [status, id]
    );

    if (result.affectedRows === 0)
      return handleNotFound(res, "Không tìm thấy đơn hàng");
    handleSuccess(res, { message: "Cập nhật trạng thái thành công" });
  } catch (err) {
    handleServerError(res, err);
  }
};

module.exports = {
  getAllBookings,
  getBookingById,
  createBooking,
  updateBookingStatus,
};
