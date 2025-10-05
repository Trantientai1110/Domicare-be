const express = require("express");
const router = express.Router();

const {
  getAllBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner,
} = require("../controllers/bannersCtrl");

const {
  authenticateAdmin,
  restrictTo,
} = require("../middleware/auth/authticateAdmin");

// Công khai
router.get("/all", getAllBanners);
router.get("/:id", getBannerById);

// Bảo vệ: Chỉ admin mới có quyền
router.use(authenticateAdmin);

router.post("/add", restrictTo(["admin"]), createBanner);
router.put("/:id", restrictTo(["admin"]), updateBanner);
router.delete("/:id", restrictTo(["admin"]), deleteBanner);

module.exports = router;
