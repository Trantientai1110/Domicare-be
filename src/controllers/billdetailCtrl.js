const { pool } = require("../config/db");
const {
  handleSuccess,
  handleServerError,
  handleNotFound,
  handleBadRequest,
} = require("../utils/responseHandler");

// Lấy tất cả chi tiết hóa đơn
const getAllBillDetails = async (req, res) => {
  try {
    const [details] = await pool.execute("SELECT * FROM bill_details");
    handleSuccess(res, "Danh sách chi tiết hóa đơn", details);
  } catch (error) {
    handleServerError(res, error, "Không thể lấy danh sách chi tiết hóa đơn");
  }
};

// Lấy chi tiết hóa đơn theo bill_id
const getBillDetailsByBillId = async (req, res) => {
  const { billId } = req.params;

  try {
    const [details] = await pool.execute(
      "SELECT * FROM bill_details WHERE bill_id = ?",
      [billId]
    );

    if (details.length === 0) {
      return handleNotFound(res, "Chi tiết hóa đơn");
    }

    handleSuccess(res, "Chi tiết hóa đơn", details);
  } catch (error) {
    handleServerError(res, error, "Lỗi khi lấy chi tiết hóa đơn");
  }
};

// Tạo chi tiết hóa đơn
const createBillDetail = async (req, res) => {
  const { bill_id, service_id, price_id, quantity, unit_price, total_price } = req.body;

  if (!bill_id || !service_id || !price_id || !unit_price || !total_price) {
    return handleBadRequest(res, "Vui lòng cung cấp đầy đủ thông tin");
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO bill_details (bill_id, service_id, price_id, quantity, unit_price, total_price)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [bill_id, service_id, price_id, quantity || 1, unit_price, total_price]
    );

    handleSuccess(res, "Thêm chi tiết hóa đơn thành công", { id: result.insertId });
  } catch (error) {
    handleServerError(res, error, "Lỗi khi thêm chi tiết hóa đơn");
  }
};

// Cập nhật chi tiết hóa đơn
const updateBillDetail = async (req, res) => {
  const { id } = req.params;
  const { quantity, unit_price, total_price } = req.body;

  try {
    const [result] = await pool.execute(
      `UPDATE bill_details 
       SET quantity = ?, unit_price = ?, total_price = ?
       WHERE id = ?`,
      [quantity, unit_price, total_price, id]
    );

    if (result.affectedRows === 0) {
      return handleNotFound(res, "Chi tiết hóa đơn");
    }

    handleSuccess(res, "Cập nhật chi tiết hóa đơn thành công");
  } catch (error) {
    handleServerError(res, error, "Lỗi khi cập nhật chi tiết hóa đơn");
  }
};

// Xóa chi tiết hóa đơn
const deleteBillDetail = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.execute("DELETE FROM bill_details WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return handleNotFound(res, "Chi tiết hóa đơn");
    }

    handleSuccess(res, "Xóa chi tiết hóa đơn thành công");
  } catch (error) {
    handleServerError(res, error, "Lỗi khi xóa chi tiết hóa đơn");
  }
};

module.exports = {
  getAllBillDetails,
  getBillDetailsByBillId,
  createBillDetail,
  updateBillDetail,
  deleteBillDetail,
};
