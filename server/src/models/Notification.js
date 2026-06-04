const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  type: { type: String, enum: ["task_assigned","comment_added","project_update","deadline","mention"], required: true },
  message: { type: String, required: true },
  link: String,
  isRead: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model("Notification", schema);
