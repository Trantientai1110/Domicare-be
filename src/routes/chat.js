// routes/chat.routes.js
const router = require('express').Router();
const { authenticateUser } = require('../middleware/auth/authenticateUser');
const chatCtrl = require('../controllers/chatmessageCtrl');

router.use(authenticateUser);

// lấy lịch sử tin nhắn với partner
router.get('/:partnerId/messages', chatCtrl.getMessages);

// gửi tin nhắn qua REST
router.post('/send', chatCtrl.sendMessage);

// đánh dấu đã đọc
router.put('/:partnerId/read', chatCtrl.markAsRead);

module.exports = router;
