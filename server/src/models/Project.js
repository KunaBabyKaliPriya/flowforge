const mongoose = require("mongoose");
const { PRIORITY, PROJECT_STATUS } = require("../constants");

const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  priority: { type: String, enum: PRIORITY, default: "medium" },
  status: { type: String, enum: PROJECT_STATUS, default: "active" },
  deadline: Date,
  archived: { type: Boolean, default: false },
  color: { type: String, default: "#7c5cff" }
}, { timestamps: true });

module.exports = mongoose.model("Project", schema);
