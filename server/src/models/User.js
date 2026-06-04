const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { ROLES } = require("../constants");

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: Object.values(ROLES), default: ROLES.MEMBER },
  avatar: String,
  refreshToken: { type: String, select: false },
  resetToken: { type: String, select: false },
  resetTokenExpires: { type: Date, select: false }
}, { timestamps: true });

schema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
schema.methods.compare = function (pw) { return bcrypt.compare(pw, this.password); };
module.exports = mongoose.model("User", schema);
