const Joi = require("joi");
exports.register = Joi.object({
  name: Joi.string().min(2).max(60).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  role: Joi.string().valid("admin","manager","member")
});
exports.login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});
