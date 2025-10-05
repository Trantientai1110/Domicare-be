const { pool } = require("../config/db");
const {
  handleSuccess,
  handleServerError,
  handleNotFound,
  handleBadRequest,
} = require("../utils/responseHandler");

const getAllrequest = async (req, res) => {
  try {
    const [row] = await pool.execute("SELECT * FROM service_requests");
    handleSuccess(res, row);
  } catch (err) {
    handleServerError(res, err);
  }
};

// User tạo service request (Confirm booking)
const createRequest = async (req, res) => {
  try {
    const { booking_detail_id, service_id, address, schedule_time, note } =
      req.body;
    const userId = req.user.id; // user đăng nhập

    const [result] = await pool.execute(
      `INSERT INTO service_requests 
        (user_id, booking_detail_id, service_id, address, schedule_time, note, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
      [
        userId,
        booking_detail_id ?? null,
        service_id,
        address,
        schedule_time,
        note ?? null,
      ]
    );

    handleSuccess(res, {
      id: result.insertId,
      message: "Yêu cầu dịch vụ đã được tạo",
      status: "pending",
    });
  } catch (err) {
    handleServerError(res, err);
  }
};

// Cập nhật trạng thái request (completed hoặc cancelled)
const updateStatus = async (req, res) => {
  const requestId = req.params.id;
  const { status, reason } = req.body;

  if (!["completed", "cancelled"].includes(status)) {
    return handleBadRequest(res, "Trạng thái không hợp lệ.");
  }

  try {
    const [check] = await pool.execute(
      "SELECT * FROM service_requests WHERE id = ?",
      [requestId]
    );
    if (check.length === 0) {
      return handleNotFound(res, "Yêu cầu không tồn tại.");
    }

    if (status === "cancelled") {
      await pool.execute(
        "UPDATE service_requests SET status = ?, note = ?, updated_at = NOW() WHERE id = ?",
        [status, reason || "Không có lý do", requestId]
      );
    } else {
      await pool.execute(
        "UPDATE service_requests SET status = ?, updated_at = NOW() WHERE id = ?",
        [status, requestId]
      );
    }

    return handleSuccess(
      res,
      `Yêu cầu đã được cập nhật sang trạng thái ${status}.`
    );
  } catch (error) {
    return handleServerError(res, error);
  }
};

// Worker nhận yêu cầu
const acceptRequest = async (req, res) => {
  const requestId = req.body.request_id;
  const workerId = req.user.id;

  try {
    const [check] = await pool.execute(
      "SELECT * FROM service_requests WHERE id = ? AND status = 'pending'",
      [requestId]
    );

    if (check.length === 0) {
      return handleNotFound(res, "Yêu cầu không tồn tại hoặc đã được xử lý.");
    }

    await pool.execute(
      "UPDATE service_requests SET status = 'accepted', worker_id = ? WHERE id = ?",
      [workerId, requestId]
    );

    return handleSuccess(res, "Yêu cầu đã được chấp nhận.");
  } catch (error) {
    return handleServerError(res, err);
  }
};

// Worker từ chối yêu cầu
const rejectRequest = async (req, res) => {
  const requestId = req.body.request_id;
  const workerId = req.user.id;

  try {
    const [check] = await pool.execute(
      "SELECT * FROM service_requests WHERE id = ? AND status = 'pending'",
      [requestId]
    );

    if (check.length === 0) {
      return handleNotFound(res, "Yêu cầu không tồn tại hoặc đã được xử lý.");
    }

    await pool.execute(
      "UPDATE service_requests SET status = 'rejected', worker_id = ? WHERE id = ?",
      [workerId, requestId]
    );

    return handleSuccess(res, "Yêu cầu đã bị từ chối.");
  } catch (error) {
    return handleServerError(res, err);
  }
};
// ✅ User xem Upcoming (pending, accepted, in_progress)
const getUpcoming = async (req, res) => {
  const userId = req.user.id;
  try {
    const [rows] = await pool.execute(
      `SELECT 
      sr.booking_detail_id,
      sr.user_id,
      sr.service_id,
      sr.worker_id,
      sr.address,
      sr.schedule_time,
      sr.note,
      sr.status,
      sr.created_at,
      sr.updated_at,
      s.price,
      s.service_name,
      s.image_url
      FROM service_requests sr
      LEFT JOIN Booking_details b ON b.id = sr.booking_detail_id
      LEFT JOIN Bookings bk ON bk.id = b.Booking_id
      JOIN services s ON s.id = sr.service_id
      WHERE sr.user_id = ? 
      AND sr.status IN ('pending','accepted','in_progress')
      ORDER BY sr.schedule_time ASC`,
      [userId]
    );
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Lịch sử hoàn thành
const getCompletedHistory = async (req, res) => {
  const userId = req.user.id;
  try {
    const [rows] = await pool.execute(
      `SELECT sr.booking_detail_id,
              sr.user_id,
              sr.service_id,
              sr.worker_id,
              sr.address,
              sr.schedule_time,
              sr.note,
              sr.status,
              sr.created_at,
              sr.updated_at,
              s.price,
              s.service_name,
              s.image_url
       FROM service_requests sr
       JOIN services s ON s.id = sr.service_id
       WHERE sr.user_id = ? AND sr.status = 'completed'
       ORDER BY sr.updated_at DESC`,
      [userId]
    );
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

// Lịch sử đã hủy
const getCancelledHistory = async (req, res) => {
  const userId = req.user.id;
  try {
    const [rows] = await pool.execute(
      `SELECT sr.booking_detail_id,
              sr.user_id,
              sr.service_id,
              sr.worker_id,
              sr.address,
              sr.schedule_time,
              sr.note,
              sr.status,
              sr.created_at,
              sr.updated_at,
              s.price,
              s.service_name,
              s.image_url
       FROM service_requests sr
       JOIN services s ON s.id = sr.service_id
       WHERE sr.user_id = ? AND sr.status = 'cancelled'
       ORDER BY sr.updated_at DESC`,
      [userId]
    );
    handleSuccess(res, rows);
  } catch (err) {
    handleServerError(res, err);
  }
};

module.exports = {
  acceptRequest,
  rejectRequest,
  getAllrequest,
  updateStatus,
  // getHistory,
  getUpcoming,
  createRequest,
  getCompletedHistory,
  getCancelledHistory,
};
