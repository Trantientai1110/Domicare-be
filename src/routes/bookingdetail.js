const express = require("express");
const router = express.Router();

const {
  getBookingDetailsByBookingId,
  createBookingDetail,
  updateBookingDetail,
  deleteBookingDetail,
} = require("../controllers/bookingdetailCtrl");

const { authenticateUser } = require("../middleware/auth/authenticateUser");
const { authenticateAdmin } = require("../middleware/auth/authticateAdmin");

// --- USER: lấy chi tiết đơn hàng theo booking_id ---
router.get("/:bookingId",authenticateAdmin, getBookingDetailsByBookingId);

// --- ADMIN: thêm chi tiết đơn hàng ---
router.post("/", authenticateAdmin, createBookingDetail);

// --- ADMIN: cập nhật chi tiết đơn hàng ---
router.put("/:id", authenticateAdmin, updateBookingDetail);

// --- ADMIN: xóa chi tiết đơn hàng ---
router.delete("/:id", authenticateAdmin, deleteBookingDetail);

module.exports = router;
