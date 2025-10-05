const express = require("express");
const router = express.Router();

const {
  getAllServicePricings,
  getServicePricingById,
  getServicePricingsByServiceId,
  createServicePricing,
  updateServicePricing,
  deleteServicePricing,
} = require("../controllers/servicepricingsCtrl");

const {authenticateAdmin, restrictTo,} = require("../middleware/auth/authticateAdmin");

// Công khai
router.get("/", getAllServicePricings);
router.get("/:id", getServicePricingById);
router.get("/service/:serviceId", getServicePricingsByServiceId);

// Bảo vệ: Chỉ admin được phép thao tác
router.use(authenticateAdmin);

router.post("/", restrictTo(["admin"]), createServicePricing);
router.put("/:id", restrictTo(["admin"]), updateServicePricing);
router.delete("/:id", restrictTo(["admin"]), deleteServicePricing);

module.exports = router;
