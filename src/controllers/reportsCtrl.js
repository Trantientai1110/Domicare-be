const { pool } = require('../config/db');
const { handleSuccess, handleServerError, handleNotFound } = require('../utils/responseHandler');

// Lấy tất cả báo cáo (chỉ admin)
const getAllReports = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM reports ORDER BY report_date DESC');
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Người dùng tạo báo cáo
const createReport = async (req, res) => {
  const { report_title, report_content } = req.body;
  const userId = req.user.id;

  try {
    await pool.execute(
      'INSERT INTO reports (user_id, report_title, report_content) VALUES (?, ?, ?)',
      [userId, report_title, report_content]
    );
    handleSuccess(res, null, 'Đã gửi báo cáo thành công');
  } catch (err) {
    handleServerError(res, err);
  }
};

// Cập nhật trạng thái báo cáo (admin)
const updateReportStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const [result] = await pool.execute(
      'UPDATE reports SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) return handleNotFound(res);
    handleSuccess(res, null, 'Cập nhật trạng thái thành công');
  } catch (err) {
    handleServerError(res, err);
  }
};

module.exports = { getAllReports, createReport, updateReportStatus };
