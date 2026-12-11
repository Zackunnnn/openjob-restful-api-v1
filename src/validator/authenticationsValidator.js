const Joi = require('joi');

const postAuthSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().min(1).required(),
});

module.exports = {
  postAuthSchema,
  refreshTokenSchema,
};
