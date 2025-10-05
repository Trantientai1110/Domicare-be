const express = require('express');
const router = express.Router();
const reportsCtrl = require('../controllers/reportsCtrl');
const { authenticateUser} = require('../middleware/auth/authenticateUser');
const { authenticateAdmin, restrictTo} = require ('../middleware/auth/authticateAdmin')

// Người dùng gửi báo cáo
router.post('/:id', authenticateUser, reportsCtrl.createReport);

// Admin lấy tất cả báo cáo
router.get('/list', authenticateAdmin, restrictTo('admin'), reportsCtrl.getAllReports);

// Admin cập nhật trạng thái báo cáo
router.put('/:id', authenticateAdmin, restrictTo('admin'), reportsCtrl.updateReportStatus);

module.exports = router;
