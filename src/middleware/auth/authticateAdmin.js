

const { handleUnauthorized } = require("../../utils/responseHandler");
const { verifyToken } = require("./baseVerifyToken");

const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return handleUnauthorized(res, "Không tìm thấy token xác thực.");
  }

  const token = authHeader.split(" ")[1];
  const { valid, decoded, error } = verifyToken(token);

  if (!valid) {
    return handleUnauthorized(res, `Token không hợp lệ: ${error}`);
  }

  if (decoded.role !== "admin") {
    return handleUnauthorized(res, "Bạn không phải admin.");
  }

  req.admin = {
    id: decoded.id,
    email: decoded.email,
    role: decoded.role,
  };
  next();
};


const restrictTo = (roles , actions = ['GET', 'POST', 'PUT', 'DELETE']) => {
  return (req, res, next) => {

    if (!req.admin || !roles.includes(req.admin.role)) {
      return handleUnauthorized(res, "Bạn không có quyền truy cập");
    }
    if (!actions.includes(req.method)) {
      return handleUnauthorized(res, "Hành động này không được phép");
    }
    next();
  };
};

module.exports = { authenticateAdmin, restrictTo };
