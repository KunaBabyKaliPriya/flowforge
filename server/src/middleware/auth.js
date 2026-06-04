const { verifyAccess } = require("../utils/jwt");
const ApiError = require("../utils/ApiError");

exports.protect = (req, _res, next) => {
  try {
    const h = req.headers.authorization || "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : null;
    if (!token) throw new ApiError(401, "Not authenticated");
    req.user = verifyAccess(token);
    next();
  } catch { next(new ApiError(401, "Invalid or expired token")); }
};

exports.authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) return next(new ApiError(403, "Forbidden"));
  next();
};
