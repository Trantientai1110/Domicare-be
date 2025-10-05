const { pool } = require("../config/db");
const {
  handleServerError,
  handleSuccess,
  handleNotFound,
} = require("../utils/responseHandler");

// Lấy tất cả đánh giá cho một dịch vụ
exports.getFeedbacksByService = async (req, res) => {
  const { service_id } = req.params;
  try {
    const [rows] = await pool.execute(
      "SELECT r.*, u.full_name FROM reviews r JOIN users u ON r.target_user_id  = u.id WHERE r.service_id = ?",
      [service_id]
    );
    handleSuccess(res, rows);
  } catch (error) {
    handleServerError(res, error);
  }
};

// Thêm đánh giá
exports.createFeedback = async (req, res) => {
  const { service_id, rating, comment } = req.body;
  const user_id = req.user.id;

  try {
    const [result] = await pool.execute(
      "INSERT INTO reviews (target_user_id, service_id, rating, comment) VALUES (?, ?, ?, ?)",
      [target_user_id, service_id, rating, comment]
    );
    handleSuccess(res, {
      id: result.insertId,
      target_user_id,
      service_id,
      rating,
      comment,
    });
  } catch (error) {
    handleServerError(res, error);
  }
};

// Xóa feedback (chỉ người dùng đã tạo mới được xóa)
exports.deleteFeedback = async (req, res) => {
  const reviewer_id = req.params.id;
  const user_id = req.user.id;

  try {
    const [reviewer] = await pool.execute(
      "SELECT * FROM reviews WHERE reviewer_id = ?",
      [reviewer_id]
    );
    if (reviewer.length === 0)
      return handleNotFound(res, "Feedback không tồn tại.");

    if (reviewer[0].user_id !== user_id) {
      return res.status(403).json({
        success: false,
        message: "Bạn không có quyền xóa feedback này.",
      });
    }

    await pool.execute("DELETE FROM reviews WHERE reviewer_id = ?", [
      reviewer_id,
    ]);
    handleSuccess(res, { message: "Đã xóa feedback thành công." });
  } catch (error) {
    handleServerError(res, error);
  }
};
