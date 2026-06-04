const Task = require("../models/Task");
const Notification = require("../models/Notification");

exports.list = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.projectId) filter.projectId = req.query.projectId;
    if (req.query.assigned === "me") filter.assignedTo = req.user.id;
    const tasks = await Task.find(filter).populate("assignedTo", "name email avatar").sort("order createdAt");
    res.json({ success: true, tasks });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, createdBy: req.user.id });
    const populated = await task.populate("assignedTo", "name email avatar");
    req.io?.to(`project:${task.projectId}`).emit("task:created", populated);
    for (const uid of task.assignedTo || []) {
      const n = await Notification.create({ userId: uid, type: "task_assigned", message: `You were assigned to "${task.title}"`, link: `/projects/${task.projectId}` });
      req.io?.to(`user:${uid}`).emit("notification:new", n);
    }
    res.status(201).json({ success: true, task: populated });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate("assignedTo","name email avatar");
    req.io?.to(`project:${task.projectId}`).emit("task:updated", task);
    res.json({ success: true, task });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    req.io?.to(`project:${task.projectId}`).emit("task:deleted", { id: task._id });
    res.json({ success: true });
  } catch (e) { next(e); }
};
