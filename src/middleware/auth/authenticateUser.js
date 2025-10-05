const { handleUnauthorized } = require("../../utils/responseHandler");
const { verifyToken } = require("./baseVerifyToken");

const authenticateUser = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return handleUnauthorized(res, "Không tìm thấy token xác thực.");
  }

  const token = authHeader.split(" ")[1];
  const { valid, decoded, error } = verifyToken(token);

  if (!valid) {
    return handleUnauthorized(res, `Token không hợp lệ: ${error}`);
  }

  if (!["user", "worker"].includes(decoded.role)) {
    return handleUnauthorized(res, "Không có quyền người dùng.");
  }
  req.user = {
    id: decoded.id,
    email: decoded.email,
    role: decoded.role,
  };

  next();
};

const restrictToRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return handleUnauthorized(
        res,
        `Bạn không có quyền truy cập tài nguyên này (yêu cầu role: ${roles.join(
          ", "
        )}).`
      );
    }
    next();
  };
};

module.exports = { authenticateUser, restrictToRole };
