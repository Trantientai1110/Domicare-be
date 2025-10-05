const express = require("express");
const router = express.Router();

const {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
} = require("../controllers/bookingsCtrl");

const { authenticateUser } = require("../middleware/auth/authenticateUser");
const {
  authenticateAdmin,
  restrictTo,
} = require("../middleware/auth/authticateAdmin");

// 🔐 USER ROUTES
router.post("/add", authenticateUser, createBooking); // User tạo booking
router.get("/alluser", authenticateUser, getAllBookings); // User xem tất cả booking của họ

// 🔒 ADMIN ROUTES
router.get("/all", authenticateAdmin, restrictTo("admin"), getAllBookings); // Admin xem tất cả
router.get("/:id", authenticateAdmin, restrictTo("admin"), getBookingById); // Admin xem chi tiết
router.patch("/:id",
  authenticateAdmin,
  restrictTo("admin"),
  updateBookingStatus); // Admin cập nhật trạng thái

module.exports = router;
