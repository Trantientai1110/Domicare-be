const express = require("express");
const router = express.Router();

const {
  getAllPromotions,
  getPromotionById,
  createPromotion,
  updatePromotion,
  deletePromotion,
} = require("../controllers/promotionsCtrl");

const {
  authenticateAdmin,
  restrictTo,
} = require("../middleware/auth/authticateAdmin");

// Công khai
router.get("/all", getAllPromotions);
router.get("/:id", getPromotionById);

// Bảo vệ: Chỉ admin mới có quyền
router.use(authenticateAdmin);

router.post("/add", restrictTo(["admin"]), createPromotion);
router.put("/:id", restrictTo(["admin"]), updatePromotion);
router.delete("/:id", restrictTo(["admin"]), deletePromotion);

module.exports = router;
 