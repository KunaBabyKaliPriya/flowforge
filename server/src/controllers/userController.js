const User = require("../models/User");
exports.list = async (_req, res, next) => {
  try { const users = await User.find().select("-password"); res.json({ success: true, users }); }
  catch (e) { next(e); }
};
exports.stats = async (_req, res, next) => {
  try {
    const Project = require("../models/Project");
    const Task = require("../models/Task");
    const [users, projects, tasks, done] = await Promise.all([
      User.countDocuments(), Project.countDocuments(), Task.countDocuments(),
      Task.countDocuments({ status: "completed" })
    ]);
    res.json({ success: true, stats: { users, projects, tasks, completionRate: tasks ? Math.round(done*100/tasks) : 0 } });
  } catch (e) { next(e); }
};
