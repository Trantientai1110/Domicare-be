const express = require('express');
const feedbacksCtrl = require('../controllers/feedbacksCtrl');
const { authenticateUser } = require('../middleware/auth/authenticateUser');

const router = express.Router();

// Lấy tất cả feedback theo service
router.get('/service/:service_id', feedbacksCtrl.getFeedbacksByService);

// Tạo feedback mới (chỉ user)
router.post('/add', authenticateUser, feedbacksCtrl.createFeedback);

// Xoá feedback (chỉ user đã tạo mới được xóa)
router.delete('/:service_id/:id', authenticateUser, feedbacksCtrl.deleteFeedback);

module.exports = router;
