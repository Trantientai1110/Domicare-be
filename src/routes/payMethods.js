const express = require('express');
const router = express.Router();
const payMethodsCtrl = require('../controllers/payMethodsCtrl');
const { authenticateAdmin, restrictTo } = require('../middleware/auth/authticateAdmin');

// Public - có thể hiển thị cho user lựa chọn
router.get('/chose', payMethodsCtrl.getAllPayMethods);

// Admin - quản lý phương thức thanh toán
router.post('/', authenticateAdmin, restrictTo('admin'), payMethodsCtrl.createPayMethod);
router.put('/:id', authenticateAdmin, restrictTo('admin'), payMethodsCtrl.updatePayMethod);
router.delete('/:id', authenticateAdmin, restrictTo('admin'), payMethodsCtrl.deletePayMethod);

module.exports = {router};
