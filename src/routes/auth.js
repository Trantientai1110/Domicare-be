const express = require('express');
const { loginAdmin, loginUser, getLogedAdmin } = require('../controllers/authCtrl.js');
const { verifyToken } = require('../middleware/auth/baseVerifyToken');
const { registerAccount } = require('../controllers/registerCtrl.js');
const router = express.Router();


router.post('/login/admin', loginAdmin);

router.post('/login/user', loginUser);

router.get('/me/admin', verifyToken,getLogedAdmin);

router.post('/register', registerAccount);

module.exports = router;