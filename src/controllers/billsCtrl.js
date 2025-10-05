const { pool } = require("../config/db");
const {
  handleServerError,
  handleSuccess,
  handleNotFound,
} = require("../utils/responseHandler");

// Lấy tất cả các hóa đơn
const getAllBills = async (req, res) => {
  try {
    const [bills] = await pool.execute(`
      SELECT b.*, u.full_name , p.name
      FROM bills b
      JOIN users u ON b.user_id = u.id
      LEFT JOIN pay_methods p ON b.pay_method_id = p.id
      ORDER BY b.created_at DESC
    `);
    return handleSuccess(res, "Lay danh sach thanh cong!", bills);
  } catch (error) {
    return handleServerError(res, "Lỗi khi lấy danh sách hóa đơn");
  }
};

// Lấy chi tiết 1 hóa đơn
const getBillById = async (req, res) => {
  const { id } = req.params;
  try {
    const [billRows] = await pool.execute(
      `SELECT * FROM bills WHERE id = ?`,
      [id]
    );
    if (billRows.length === 0) {
      return handleNotFound(res, "Không tìm thấy hóa đơn");
    }

    const [detailsRows] = await pool.execute(
      `SELECT bd.*, s.service_name
       FROM bill_details bd
       JOIN services s ON bd.service_id = s.id
       WHERE bd.bill_id = ?`,
      [id]
    );

    return handleSuccess(res, "lay thanh cong", {
      bill: billRows[0],
      details: detailsRows,
    });
  } catch (error) {
    return handleServerError(res, error, "Lỗi khi lấy hóa đơn");
  }
};

// Tạo mới hóa đơn
const createBill = async (req, res) => {
  const {
    user_id,
    pay_method_id,
    total_price,
    booking_date,
    address,
    note,
    details, // mảng [{ service_id, price_id, quantity, unit_price, total_price }]
  } = req.body;

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [billResult] = await conn.execute(
      `INSERT INTO bills (user_id, pay_method_id, total_price, booking_date, address, note)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, pay_method_id, total_price, booking_date, address, note]
    );

    const bill_id = billResult.insertId;

    for (const item of details) {
      await conn.execute(
        `INSERT INTO bill_details (bill_id, service_id, price_id, quantity, unit_price, total_price)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          bill_id,
          item.service_id,
          item.price_id,
          item.quantity,
          item.unit_price,
          item.total_price,
        ]
      );
    }

    await conn.commit();
    res.status(201).json({ message: "Tạo hóa đơn thành công", bill_id });
  } catch (error) {
    await conn.rollback();
    return handleServerError(res, error, "Lỗi khi tạo hóa đơn");
  } finally {
    conn.release();
  }
};

// Cập nhật trạng thái hóa đơn
const updateBillStatus = async (req, res) => {
  const { id } = req.params;
  const { order_status, payment_status } = req.body;
  try {
    await pool.execute(
      `UPDATE bills SET order_status = ?, payment_status = ? WHERE id = ?`,
      [order_status, payment_status, id]
    );
    return handleSuccess(res, "Cập nhật trạng thái hóa đơn thành công");
  } catch (error) {
    return handleServerError(res, error, "Lỗi khi cập nhật hóa đơn");
  }
};

// Xoá hóa đơn
const deleteBill = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute(`DELETE FROM bill_details WHERE bill_id = ?`, [id]);
    await pool.execute(`DELETE FROM bills WHERE id = ?`, [id]);
    return handleSuccess(res, "Xoá hóa đơn thành công");
  } catch (error) {
    return handleServerError(res, error, "Lỗi khi xoá hóa đơn");
  }
};

module.exports = {
  getAllBills,
  getBillById,
  createBill,
  updateBillStatus,
  deleteBill,
};
