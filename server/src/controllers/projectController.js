const Project = require("../models/Project");
const ApiError = require("../utils/ApiError");

exports.list = async (req, res, next) => {
  try {
    const q = { $or: [{ owner: req.user.id }, { members: req.user.id }], archived: false };
    const projects = await Project.find(q).populate("owner members", "name email avatar").sort("-createdAt");
    res.json({ success: true, projects });
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const p = await Project.findById(req.params.id).populate("owner members", "name email avatar role");
    if (!p) throw new ApiError(404, "Project not found");
    res.json({ success: true, project: p });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, owner: req.user.id, members: [req.user.id, ...(req.body.members||[])] });
    req.io?.emit("project:created", project);
    res.status(201).json({ success: true, project });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const p = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    req.io?.to(`project:${p._id}`).emit("project:updated", p);
    res.json({ success: true, project: p });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try { await Project.findByIdAndDelete(req.params.id); res.json({ success: true }); }
  catch (e) { next(e); }
};

exports.addMember = async (req, res, next) => {
  try {
    const p = await Project.findByIdAndUpdate(req.params.id, { $addToSet: { members: req.body.userId } }, { new: true });
    res.json({ success: true, project: p });
  } catch (e) { next(e); }
};
