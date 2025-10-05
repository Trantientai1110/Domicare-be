const { pool } = require("../config/db");
const {
  handleSuccess,
  handleServerError,
  handleNotFound,
} = require("../utils/responseHandler");

// Lấy chi tiết đơn hàng theo booking_id
const getBookingDetailsByBookingId = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const [rows] = await pool.execute(
      `SELECT bd.*, s.service_name 
       FROM booking_details bd
       JOIN services s ON bd.service_id = s.id
       WHERE bd.booking_id = ?`,
      [bookingId]
    );

    if (rows.length === 0) return handleNotFound(res, "Không có chi tiết nào");
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Thêm chi tiết đơn hàng
const createBookingDetail = async (req, res) => {
  try {
    const { booking_id, service_id, quantity, price } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO booking_details (booking_id, service_id, quantity, price) VALUES (?, ?, ?, ?)`,
      [booking_id, service_id, quantity, price]
    );

    handleSuccess(res, {
      id: result.insertId,
      message: "Thêm chi tiết đơn hàng thành công",
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

const updateBookingDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const { service_id, quantity, price } = req.body;

    const [result] = await pool.execute(
      `UPDATE booking_details SET service_id = ?, quantity = ?, price = ? WHERE id = ?`,
      [service_id, quantity, price, id]
    );

    if (result.affectedRows === 0) return handleNotFound(res, "Không tìm thấy chi tiết đơn hàng");

    handleSuccess(res, { message: "Cập nhật chi tiết đơn hàng thành công" });
  } catch (err) {
    handleServerError(res, err);
  }
};

const deleteBookingDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      `DELETE FROM booking_details WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) return handleNotFound(res, "Không tìm thấy chi tiết đơn hàng");

    handleSuccess(res, { message: "Xóa chi tiết đơn hàng thành công" });
  } catch (err) {
    handleServerError(res, err);
  }
};



module.exports = {
  getBookingDetailsByBookingId,
  createBookingDetail,
  updateBookingDetail,
  deleteBookingDetail,
};
