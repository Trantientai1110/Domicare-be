const { pool } = require("../config/db");
const {
  handleServerError,
  handleSuccess,
  handleNotFound,
} = require("../utils/responseHandler");


// Lấy tất cả mục yêu thích của 1 user
const getFavoritesByUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const [favorites] = await pool.execute(
      `SELECT * FROM favorites WHERE user_id = ?`,
      [userId]
    );

    if (favorites.length === 0) return handleNotFound(res, "Không có mục yêu thích nào");

    return handleSuccess(res, favorites);
  } catch (error) {
    return handleServerError(res, error);
  }
};

// Thêm một mục yêu thích (service hoặc nhân viên)
const createFavorite = async (req, res) => {
  const { user_id, target_user_id, service_id } = req.body;

  if (!target_user_id && !service_id) {
    return res.status(400).json({
      success: false,
      message: "Phải cung cấp target_user_id hoặc service_id",
    });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO favorites (user_id, target_user_id, service_id) VALUES (?, ?, ?)`,
      [user_id, target_user_id || null, service_id || null]
    );
    return handleSuccess(res, { id: result.insertId });
  } catch (error) {
    return handleServerError(res, error);
  }
};

// Xóa một mục yêu thích (theo id)
const deleteFavorite = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.execute(
      `DELETE FROM favorites WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) return handleNotFound(res, "Không tìm thấy mục yêu thích");

    return handleSuccess(res, "Xoá mục yêu thích thành công");
  } catch (error) {
    return handleServerError(res, error, "loi he thong");
  }
};

module.exports = {
  getFavoritesByUser,
  createFavorite,
  deleteFavorite,
};
