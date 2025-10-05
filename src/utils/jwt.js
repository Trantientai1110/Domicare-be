const jwt = require("jsonwebtoken");
const { handleUnauthorized } = require("./responseHandler");

const ACCESS_TOKEN_SECRET = process.env.JWT_SECRET || "11102003";
const REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET || "26102003";

const ACCESS_TOKEN_EXPIRES_IN = "1d";
const REFRESH_TOKEN_EXPIRES_IN = "7d";

const refreshTokens = [];

const generateAdminToken = (admin) => {
  return jwt.sign(
    {
      id: admin.id,
      email: admin.email,
      role: admin.role,
    },
    ACCESS_TOKEN_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
  );
};
const generateUserToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    ACCESS_TOKEN_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
  );
};
const generateRefreshToken = (account) => {
  const token = jwt.sign(
    {
      id: account.id,
      email: account.email,
      role: account.role,
    },
    REFRESH_TOKEN_SECRET,
    { expiresIn: REFRESH_TOKEN_EXPIRES_IN }
  );
  refreshTokens.push(token);
  return token;
};

const refreshAccessToken = (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken || !refreshTokens.includes(refreshToken)) {
    return handleUnauthorized(res, "refresh token khong hop le");
  }
  try {
    const decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);

    const newAccessToken = 
    decoded.role === "admin"
    
      ? generateAdminToken(decoded)
      : generateUserToken(decoded);

 
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    return handleUnauthorized(
      res,
      "Refresh token đã hết hạn hoặc không hợp lệ "
    );
  }
};

module.exports = {
  generateAdminToken,
  generateUserToken,
  generateRefreshToken,
  refreshAccessToken,
};
