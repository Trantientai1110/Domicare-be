const express = require("express");
const router = express.Router();

const {
  getAllBillDetails,
  getBillDetailsByBillId,
  createBillDetail,
  updateBillDetail,
  deleteBillDetail,
} = require("../controllers/billdetailCtrl");

// Lấy tất cả chi tiết hóa đơn
router.get("/all", getAllBillDetails);

// Lấy chi tiết hóa đơn theo bill_id
router.get("/bill/:billId", getBillDetailsByBillId);

// Tạo mới một dòng chi tiết hóa đơn
router.post("/", createBillDetail);

// Cập nhật một dòng chi tiết hóa đơn
router.put("/:id", updateBillDetail);

// Xoá một dòng chi tiết hóa đơn
router.delete("/:id", deleteBillDetail);

module.exports = router;
