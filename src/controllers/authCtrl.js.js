const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");
const {
  generateAdminToken,
  generateUserToken,
  generateRefreshToken,
} = require("../utils/jwt");
const {
  handleUnauthorized,
  handleNotFound,
  handleSuccess,
  handleServerError,
} = require("../utils/responseHandler");

const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return handleUnauthorized(res, "vui long cap email hoặc mật khẩu.");

  try {
    const [adminRows] = await pool.execute(
      "SELECT * FROM admins WHERE email = ?",
      [email]
    );

    if (adminRows.length === 0) {
      return handleUnauthorized(res, "Tài khoản không tồn tại.");
    }

    const admin = adminRows[0];

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return handleUnauthorized(res, "Sai mật khẩu.");
    }

    const accessToken =
      admin.role === "admin"
        ? generateAdminToken(admin)
        : generateUserToken(admin);

    const refreshToken = generateRefreshToken(admin);

    return handleSuccess(res, "Đăng nhập thành công.", {
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return handleServerError(res, error, "loi dang nhap");
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return handleUnauthorized(res, "vui long cap email hoặc mật khẩu.");

  try {
    const [userRows] = await pool.execute(
      "SELECT * FROM users WHERE email = ?",
       [email]
    );

    if (userRows.length === 0) {
      return handleUnauthorized(res, "Tài khoản không tồn tại.");
    }

    const user = userRows[0];

    if (!user.password) {
      return handleUnauthorized(res, "Tài khoản không có mật khẩu.");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return handleUnauthorized(res, "Sai mật khẩu.");
    }
    if (user.role !== "user" && user.role !== "worker") {
      return handleUnauthorized(res, "Vai trò không hợp lệ.");
    }

    const accessToken = generateUserToken(user);
    const refreshToken = generateRefreshToken(user);

    return handleSuccess(res, "Đăng nhập thành công.", {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return handleServerError(res, error, "loi dang nhap");
  }
};

const getLogedAdmin = async (req, res) => {
  try {
    const adminId = req.admin?.id;

    if (!adminId) {
      return handleUnauthorized(res, "Vui lòng đăng nhập.");
    }
    if (!["admin"].includes(req.admin.role)) {
      return handleUnauthorized(res, "Bạn không có quyền truy cập.");
    }
    const [adminRows] = await pool.query(
      "SELECT id, email, role FROM admins WHERE id = ?",
      [adminId]
    );
    const admin = adminRows[0];
    if (!admin) {
      return handleNotFound(res, " not exist");
    }
    handleSuccess(res, "successfully", data);
  } catch (error) {
    return handleServerError(res, error, "Lỗi hệ thống ");
  }
};

module.exports = { loginAdmin, loginUser, getLogedAdmin };
