const express = require("express");
const router = express.Router();
const billsCtrl = require("../controllers/billsCtrl");
const { authenticateAdmin, restrictTo } = require("../middleware/auth/authticateAdmin");

// Tạo hóa đơn mới (có cả bill và bill_details)
router.post("/add", authenticateAdmin,restrictTo(["admin"]) , billsCtrl.createBill);

// Lấy danh sách tất cả hóa đơn của user (theo token)
router.get("/all", authenticateAdmin, restrictTo(["admin"]), billsCtrl.getAllBills);

// Lấy thông tin chi tiết 1 hóa đơn
router.get("/:id", authenticateAdmin, restrictTo(["admin"]), billsCtrl.getBillById);

// Xóa hóa đơn (nếu cần)
router.delete("/:id", authenticateAdmin, restrictTo(["admin"]), billsCtrl.deleteBill);

// Cập nhật trạng thái hóa đơn hoặc trạng thái thanh toán
router.put("/:id", authenticateAdmin, restrictTo(["admin"]), billsCtrl.updateBillStatus);

module.exports = router;
