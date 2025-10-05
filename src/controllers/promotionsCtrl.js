const { pool } = require("../config/db");
const {
  handleServerError,
  handleSuccess,
  handleNotFound,
} = require("../utils/responseHandler");

// GET tất cả promotions
const getAllPromotions = async (req, res) => {
  try {
    const [rows] = await pool.execute(`SELECT * FROM promotions`);
    handleSuccess(res, rows);
  } catch (error) {
    handleServerError(res, error);
  }
};

// GET promotion theo ID
const getPromotionById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute(`SELECT * FROM promotions WHERE id = ?`, [
      id,
    ]);
    if (rows.length === 0) return handleNotFound(res);
    handleSuccess(res, rows[0]);
  } catch (error) {
    handleServerError(res, error);
  }
};

// POST tạo promotion mới
const createPromotion = async (req, res) => {
  const {
    title,
    image_url,
    description,
    discount_percent,
    start_date,
    end_date,
  } = req.body;
  try {
    const [result] = await pool.execute(
      `INSERT INTO promotions (title, image_url, description, discount_percent, start_date, end_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, image_url, description, discount_percent, start_date, end_date]
    );
    handleSuccess(res, { id: result.insertId, title });
  } catch (error) {
    handleServerError(res, error);
  }
};

// PUT cập nhật promotion
const updatePromotion = async (req, res) => {
  const { id } = req.params;
  const {
    title,
    image_url,
    description,
    discount_percent,
    start_date,
    end_date,
  } = req.body;
  try {
    const [result] = await pool.execute(
      `UPDATE promotions SET title = ?, image_url = ?, description = ?, discount_percent = ?, start_date = ?, end_date = ? WHERE id = ?`,
      [
        title,
        image_url,
        description,
        discount_percent,
        start_date,
        end_date,
        id,
      ]
    );
    if (result.affectedRows === 0) return handleNotFound(res);
    handleSuccess(res, { id, title });
  } catch (error) {
    handleServerError(res, error);
  }
};

// DELETE promotion
const deletePromotion = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.execute(`DELETE FROM promotions WHERE id = ?`, [
      id,
    ]);
    if (result.affectedRows === 0) return handleNotFound(res);
    handleSuccess(res, { id });
  } catch (error) {
    handleServerError(res, error);
  }
};

module.exports = {
  getAllPromotions,
  getPromotionById,
  createPromotion,
  updatePromotion,
  deletePromotion,
};
