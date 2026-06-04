const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const { signAccess, signRefresh, verifyRefresh } = require("../utils/jwt");

const tokens = (u) => {
  const payload = { id: u._id, role: u.role, name: u.name, email: u.email };
  return { accessToken: signAccess(payload), refreshToken: signRefresh({ id: u._id }) };
};

exports.register = async (req, res, next) => {
  try {
    const exists = await User.findOne({ email: req.body.email });
    if (exists) throw new ApiError(409, "Email already in use");
    const user = await User.create(req.body);
    const t = tokens(user);
    user.refreshToken = t.refreshToken; await user.save();
    res.status(201).json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role }, ...t });
  } catch (e) { next(e); }
};

exports.login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email }).select("+password");
    if (!user || !(await user.compare(req.body.password))) throw new ApiError(401, "Invalid credentials");
    const t = tokens(user);
    user.refreshToken = t.refreshToken; await user.save();
    res.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar }, ...t });
  } catch (e) { next(e); }
};

exports.refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) throw new ApiError(401, "Missing token");
    const decoded = verifyRefresh(refreshToken);
    const user = await User.findById(decoded.id).select("+refreshToken");
    if (!user || user.refreshToken !== refreshToken) throw new ApiError(401, "Invalid refresh");
    const t = tokens(user);
    user.refreshToken = t.refreshToken; await user.save();
    res.json({ success: true, ...t });
  } catch (e) { next(new ApiError(401, "Invalid refresh token")); }
};

exports.logout = async (req, res, next) => {
  try { await User.findByIdAndUpdate(req.user.id, { refreshToken: null }); res.json({ success: true }); }
  catch (e) { next(e); }
};

exports.me = async (req, res, next) => {
  try { const u = await User.findById(req.user.id); res.json({ success: true, user: u }); }
  catch (e) { next(e); }
};
