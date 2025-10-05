const { pool } = require("../config/db");
const {
  handleServerError,
  handleSuccess,
  handleNotFound,
} = require("../utils/responseHandler");

// GET tất cả banners
const getAllBanners = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT b.*, p.title AS promotion_title
      FROM banners b
      JOIN promotions p ON b.promotion_id = p.id
    `);
    handleSuccess(res, rows);
  } catch (error) {
    handleServerError(res, error);
  }
};

// GET banner theo ID
const getBannerById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute(`SELECT * FROM banners WHERE id = ?`, [id]);
    if (rows.length === 0) return handleNotFound(res);
    handleSuccess(res, rows[0]);
  } catch (error) {
    handleServerError(res, error);
  }
};

// POST tạo banner mới
const createBanner = async (req, res) => {
  const { promotion_id, banner_image } = req.body;
  try {
    const [result] = await pool.execute(
      `INSERT INTO banners (promotion_id, banner_image) VALUES (?, ?)`,
      [promotion_id, banner_image]
    );
    handleSuccess(res, { id: result.insertId, promotion_id, banner_image });
  } catch (error) {
    handleServerError(res, error);
  }
};

// PUT cập nhật banner
const updateBanner = async (req, res) => {
  const { id } = req.params;
  const { promotion_id, banner_image } = req.body;
  try {
    const [result] = await pool.execute(
      `UPDATE banners SET promotion_id = ?, banner_image = ? WHERE id = ?`,
      [promotion_id, banner_image, id]
    );
    if (result.affectedRows === 0) return handleNotFound(res);
    handleSuccess(res, { id, promotion_id, banner_image });
  } catch (error) {
    handleServerError(res, error);
  }
};

// DELETE banner
const deleteBanner = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.execute(`DELETE FROM banners WHERE id = ?`, [id]);
    if (result.affectedRows === 0) return handleNotFound(res);
    handleSuccess(res, { id });
  } catch (error) {
    handleServerError(res, error);
  }
};

module.exports = {
  getAllBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner,
};
