const bcrypt = require("bcrypt");
const {pool} = require("../config/db");
const { handleBadRequest, handleServerError, handleSuccess } = require("../utils/responseHandler");

const registerAccount = async (req, res) => {
  const { full_name, email, password, role = "user", address, phone, gender  } = req.body; // role mặc định là 'user'

  // Kiểm tra đầu vào
  if (!full_name || !email || !password) {
    return handleBadRequest(res, "Vui lòng nhập đầy đủ họ tên, email và mật khẩu.");
  }

  if (role !== "user" && role !== "worker") {
    return handleBadRequest(res, "Vai trò không hợp lệ. Chỉ được 'user' hoặc 'worker'.");
  }

  try {
    // Kiểm tra email đã tồn tại
    const [existing] = await pool.execute("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return handleBadRequest(res, "Email đã tồn tại trong hệ thống.");
    }

    // Băm mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // Lưu vào database
    const [rows] = await pool.execute(
      "INSERT INTO users (full_name, email, password, role, address, phone, gender) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [full_name, email, hashedPassword, role, address || null, phone || null, gender || null]
    );

    return handleSuccess(res, "Đăng ký tài khoản thành công.", {
      id: rows.insertId,
      full_name,
      email,
      role,
    });
  } catch (error) {
    return handleServerError(res, error, "Lỗi khi đăng ký tài khoản.");
  }
};

module.exports = {
  registerAccount,
};
