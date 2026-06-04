const Comment = require("../models/Comment");
const Notification = require("../models/Notification");

exports.list = async (req, res, next) => {
  try {
    const comments = await Comment.find({ taskId: req.params.taskId }).populate("userId","name email avatar").sort("createdAt");
    res.json({ success: true, comments });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const c = await Comment.create({ ...req.body, userId: req.user.id });
    const populated = await c.populate("userId","name email avatar");
    req.io?.to(`task:${c.taskId}`).emit("comment:new", populated);
    for (const uid of c.mentions || []) {
      const n = await Notification.create({ userId: uid, type: "mention", message: `${req.user.name} mentioned you`, link: `/tasks/${c.taskId}` });
      req.io?.to(`user:${uid}`).emit("notification:new", n);
    }
    res.status(201).json({ success: true, comment: populated });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try { await Comment.findByIdAndDelete(req.params.id); res.json({ success: true }); }
  catch (e) { next(e); }
};
