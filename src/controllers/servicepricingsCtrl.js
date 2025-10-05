const { pool } = require("../config/db");
const {
  handleServerError,
  handleSuccess,
  handleNotFound,
} = require("../utils/responseHandler");

// Lấy tất cả các gói giá
const getAllServicePricings = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT sp.*, service_name
      FROM service_pricings sp
      JOIN services s ON sp.service_id = s.id
      ORDER BY sp.created_at DESC
    `);
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Lấy gói giá theo ID
const getServicePricingById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      "SELECT * FROM service_pricings WHERE id = ?",
      [id]
    );

    if (rows.length === 0) return handleNotFound(res, "Gói giá không tồn tại");

    handleSuccess(res, rows[0]);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Lấy gói giá theo service_id
const getServicePricingsByServiceId = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const [rows] = await pool.execute(
      "SELECT * FROM service_pricings WHERE service_id = ?",
      [serviceId]
    );

    if (rows.length === 0)
      return handleNotFound(res, "Không có gói giá nào cho dịch vụ này");

    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Thêm gói giá mới
const createServicePricing = async (req, res) => {
  try {
    const { service_id, description, price, unit } = req.body;

    if (!service_id || !price) {
      return res.status(400).json({
        success: false,
        message: "Thiếu service_id hoặc price",
      });
    }

    const [result] = await pool.execute(
      "INSERT INTO service_pricings (service_id, description, price, unit) VALUES (?, ?, ?, ?)",
      [service_id, description, price, unit || "VNĐ"]
    );

    handleSuccess(
      res,
      { id: result.insertId, ...req.body },
      "Thêm gói giá thành công"
    );
  } catch (err) {
    handleServerError(res, err);
  }
};

// Cập nhật gói giá
const updateServicePricing = async (req, res) => {
  try {
    const { id } = req.params;
    const { description, price, unit } = req.body;

    const [result] = await pool.execute(
      "UPDATE service_pricings SET description = ?, price = ?, unit = ? WHERE id = ?",
      [description, price, unit, id]
    );

    if (result.affectedRows === 0)
      return handleNotFound(res, "Gói giá không tồn tại");

    handleSuccess(res, null, "Cập nhật gói giá thành công");
  } catch (err) {
    handleServerError(res, err);
  }
};

// Xóa gói giá
const deleteServicePricing = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute(
      "DELETE FROM service_pricings WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0)
      return handleNotFound(res, "Gói giá không tồn tại");

    handleSuccess(res, null, "Xóa gói giá thành công");
  } catch (err) {
    handleServerError(res, err);
  }
};

module.exports = {
  getAllServicePricings,
  getServicePricingById,
  getServicePricingsByServiceId,
  createServicePricing,
  updateServicePricing,
  deleteServicePricing,
};
