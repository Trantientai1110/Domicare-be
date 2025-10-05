const express = require("express");
const router = express.Router();

const {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
  getServicesByCategory,
} = require("../controllers/servicesCtrl");

const {
  authenticateAdmin,
  restrictTo,
} = require("../middleware/auth/authticateAdmin");

//  Công khai
router.get("/category/:category_id", getServicesByCategory);
router.get("/all", getAllServices);
router.get("/:id", getServiceById);

//  Bảo vệ: từ đây trở đi chỉ cho admin
router.use(authenticateAdmin);

router.post("/add", restrictTo(["admin"]), createService);
router.put("/:id", restrictTo(["admin"]), updateService);
router.delete("/:id", restrictTo(["admin"]), deleteService);

module.exports = router;
