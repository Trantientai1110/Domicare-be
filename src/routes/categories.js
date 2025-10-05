// routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const categoryCtrl = require("../controllers/categoriesCtrl");

router.get("/all", categoryCtrl.getAllCategories);

module.exports = router;
