// const { pool } = require('./config/db'); // Đảm bảo bạn đã export pool từ db.js

// module.exports = (io) => {
//   io.on('connection', (socket) => {
//     console.log(`Socket connected: ${socket.id}`);

//     // Khi người dùng đăng nhập và join vào room riêng của họ
//     socket.on('join', (userId) => {
//       socket.join(userId.toString());
//       console.log(`User ${userId} joined their room`);
//     });

//     // Nhận tin nhắn từ người gửi và xử lý gửi tới người nhận
//     socket.on('send_message', async (data) => {
//       try {
//         const { sender_id, receiver_id, message } = data;

//         // Lưu vào database
//         await pool.execute(
//           `INSERT INTO chat_messages (sender_id, receiver_id, message) VALUES (?, ?, ?)`,
//           [sender_id, receiver_id, message]
//         );

//         // Gửi tin nhắn realtime tới người nhận nếu họ đang online
//         io.to(receiver_id.toString()).emit('receive_message', {
//           sender_id,
//           receiver_id,
//           message,
//           sent_at: new Date().toISOString(),
//           is_read: false
//         });

//         console.log(` Message from ${sender_id} to ${receiver_id}: "${message}"`);
//       } catch (error) {
//         console.error(' Lỗi khi gửi tin nhắn:', error);
//       }
//     });

//     socket.on('disconnect', () => {
//       console.log(` Socket disconnected: ${socket.id}`);
//     });
//   });
// };
// server.js
const http = require('http');
const app = require('./app'); 
const { Server } = require('socket.io');
const jwt = require('../middleware/auth/baseVerifyToken');
const db = require('../config/db');
const JWT_SECRET = process.env.JWT_SECRET;

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// Xác thực Socket.IO bằng JWT
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('No token'));
    const payload = jwt.verify(token, JWT_SECRET);
    socket.user = { id: payload.id };
    next();
  } catch (err) {
    next(new Error('Auth failed'));
  }
});

io.on('connection', (socket) => {
  const userId = socket.user.id;
  socket.join(`user:${userId}`);

  console.log(`✅ User ${userId} connected`);

  // Gửi tin nhắn
  socket.on('message:send', async ({ receiverId, message }, ack) => {
    try {
      const [result] = await db.query(
        'INSERT INTO chat_messages (sender_id, receiver_id, message) VALUES (?,?,?)',
        [userId, receiverId, message]
      );
      const messageId = result.insertId;

      const [rows] = await db.query('SELECT * FROM chat_messages WHERE id=?', [messageId]);
      const msg = rows[0];

      // gửi cho người nhận
      io.to(`user:${receiverId}`).emit('message:new', msg);

      // trả ack cho sender
      if (ack) ack({ ok: true, message: msg });
    } catch (err) {
      if (ack) ack({ ok: false, error: err.message });
    }
  });
});
