const express = require("express");
const router = express.Router();
const {
  acceptRequest,
  rejectRequest,
  getAllrequest,
  updateStatus,
  createRequest,
  getUpcoming,
  getCompletedHistory,
  getCancelledHistory,
} = require("../controllers/serviceRequestCtrl");
const {
  authenticateUser,
  restrictToRole,
} = require("../middleware/auth/authenticateUser");

router.get("/all", getAllrequest);
router.post("/create", authenticateUser, restrictToRole("user"), createRequest);
router.get(
  "/myrequests",
  authenticateUser,
  restrictToRole("user"),
  getUpcoming
);
router.get(
  "/completed",
  authenticateUser,
  restrictToRole("user"),
  getCompletedHistory
);

router.get(
  "/cancelled",
  authenticateUser,
  restrictToRole("user"),
  getCancelledHistory
);

router.post(
  "/:id/accept",
  authenticateUser,
  restrictToRole("worker"),
  acceptRequest
);
router.post(
  "/:id/reject",
  authenticateUser,
  restrictToRole("worker"),
  rejectRequest
);

router.put("/:id/status", authenticateUser, updateStatus);

module.exports = router;
