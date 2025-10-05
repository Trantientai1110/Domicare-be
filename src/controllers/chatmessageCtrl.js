// controllers/chat.controller.js
const {pool} = require('../config/db');

// Lấy lịch sử chat giữa user hiện tại và partnerId
const getMessages = async (req, res) => {
  try {
    const userId = req.user.id; 
    const partnerId = req.params.partnerId;

    const [messages] = await pool.query(
      `SELECT * FROM chat_messages
       WHERE (sender_id=? AND receiver_id=?)
          OR (sender_id=? AND receiver_id=?)
       ORDER BY sent_at ASC`,
      [userId, partnerId, partnerId, userId]
    );

    res.json({ success: true, messages });
  } catch (error) {
    console.error(" getMessages error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Gửi tin nhắn (qua REST, ngoài Socket.IO)
const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { receiver_id, message } = req.body;

    if (!receiver_id || !message) {
      return res.status(400).json({ success: false, message: "Missing receiverId or message" });
    }

    const [result] = await pool.query(
      `INSERT INTO chat_messages (sender_id, receiver_id, message) VALUES (?,?,?)`,
      [senderId, receiver_id, message]
    );

    const [rows] = await pool.query(`SELECT * FROM chat_messages WHERE id=?`, [result.insertId]);
    const newMessage = rows[0];

    res.json({ success: true, message: newMessage });
  } catch (error) {
    console.error("❌ sendMessage error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Đánh dấu đã đọc
const markAsRead = async (req, res) => {
  try {
    const userId = req.user.id;
    const { partnerId } = req.params;

    const [result] = await pool.query(
      `UPDATE chat_messages SET is_read=TRUE
       WHERE sender_id=? AND receiver_id=?`,
      [partnerId, userId]
    );

    res.json({ success: true, updated: result.affectedRows });
  } catch (error) {
    console.error("❌ markAsRead error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports ={getMessages,sendMessage,markAsRead}
