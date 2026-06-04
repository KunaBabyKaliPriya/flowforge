const Notification = require("../models/Notification");
exports.list = async (req, res, next) => {
  try { const items = await Notification.find({ userId: req.user.id }).sort("-createdAt").limit(50); res.json({ success: true, notifications: items }); }
  catch (e) { next(e); }
};
exports.markRead = async (req, res, next) => {
  try { await Notification.updateMany({ userId: req.user.id, isRead: false }, { isRead: true }); res.json({ success: true }); }
  catch (e) { next(e); }
};
