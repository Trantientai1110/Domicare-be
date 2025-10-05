const { pool } = require("../config/db");
const {
  handleSuccess,
  handleServerError,
  handleNotFound,
  handleBadRequest,
} = require("../utils/responseHandler");

// Lấy tất cả dịch vụ
const getAllServices = async (req, res) => {
  try {
    const [services] = await pool.execute(
      "SELECT * FROM services ORDER BY created_at DESC"
    );
    handleSuccess(res, "Lấy danh sách dịch vụ thành công", services);
  } catch (error) {
    handleServerError(res, error, "Lỗi khi lấy danh sách dịch vụ");
  }
};

// Lấy dịch vụ theo ID
const getServiceById = async (req, res) => {
  const { id } = req.params;
  try {
    const [[service]] = await pool.execute(
      "SELECT * FROM services WHERE id = ?",
      [id]
    );
    if (!service) {
      return handleNotFound(res, "Dịch vụ");
    }

    handleSuccess(res, "Lấy dịch vụ thành công", service);
  } catch (error) {
    handleServerError(res, error, "Lỗi khi lấy dịch vụ");
  }
};
const getServicesByCategory = async (req, res) => {
  const { category_id } = req.params;
  try {
    const [services] = await pool.execute(
      "SELECT s.*, c.name FROM services s JOIN categories c on s.category_id = c.id WHERE s.category_id = ?",
      [category_id]
    );

    if (services.length === 0) {
      return handleNotFound(res, "Không có dịch vụ nào trong category này");
    }

    handleSuccess(
      res,
      "Lấy danh sách dịch vụ theo category thành công",
      services
    );
  } catch (error) {
    handleServerError(res, error, "Lỗi khi lọc dịch vụ theo category");
  }
};


const createService = async (req, res) => {
  const { service_name, description, image_url, price, duration_minutes } =
    req.body;

  if (!service_name || !price) {
    return handleBadRequest(res, "Vui lòng nhập tên dịch vụ và giá");
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO services (service_name, description, image_url, price, duration_minutes)
       VALUES (?, ?, ?, ?, ?)`,
      [
        service_name,
        description || "",
        image_url || "",
        price,
        duration_minutes || null,
      ]
    );

    handleSuccess(res, "Thêm dịch vụ thành công", { id: result.insertId });
  } catch (error) {
    handleServerError(res, error, "Lỗi khi thêm dịch vụ");
  }
};

// Cập nhật dịch vụ
const updateService = async (req, res) => {
  const { id } = req.params;
  const { service_name, description, image_url, price, duration_minutes } =
    req.body;

  try {
    const [result] = await pool.execute(
      `UPDATE services
       SET service_name = ?, description = ?, image_url = ?, price = ?, duration_minutes = ?
       WHERE id = ?`,
      [service_name, description, image_url, price, duration_minutes, id]
    );

    if (result.affectedRows === 0) {
      return handleNotFound(res, "Dịch vụ");
    }

    handleSuccess(res, "Cập nhật dịch vụ thành công");
  } catch (error) {
    handleServerError(res, error, "Lỗi khi cập nhật dịch vụ");
  }
};

// Xoá dịch vụ
const deleteService = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.execute("DELETE FROM services WHERE id = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return handleNotFound(res, "Dịch vụ");
    }

    handleSuccess(res, "Xoá dịch vụ thành công");
  } catch (error) {
    handleServerError(res, error, "Lỗi khi xoá dịch vụ");
  }
};

module.exports = {
  getAllServices,
  getServiceById,
  getServicesByCategory,
  createService,
  updateService,
  deleteService,
};
