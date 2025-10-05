const express = require("express");
const router = express.Router();

const {
  getFavoritesByUser,
  createFavorite,
  deleteFavorite,
} = require("../controllers/favoritesCtrl");

const { authenticateUser } = require("../middleware/auth/authenticateUser");

// Công khai (nếu có cần)
router.get("/list", authenticateUser, getFavoritesByUser); // Có thể giới hạn cho user hiện tại



router.post("/add", authenticateUser, createFavorite);
router.delete("/:id", authenticateUser, deleteFavorite);

module.exports = router;
