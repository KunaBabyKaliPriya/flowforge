const mongoose = require("mongoose");
const { TASK_STATUS, PRIORITY } = require("../constants");

const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: String,
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, index: true },
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: TASK_STATUS, default: "todo", index: true },
  priority: { type: String, enum: PRIORITY, default: "medium" },
  dueDate: Date,
  order: { type: Number, default: 0 },
  attachments: [{ name: String, url: String, size: Number }],
  labels: [String]
}, { timestamps: true });

module.exports = mongoose.model("Task", schema);
