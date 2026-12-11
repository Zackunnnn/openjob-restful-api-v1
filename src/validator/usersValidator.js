const Joi = require('joi');

const createUserSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin', 'recruiter').default('user'),
});

module.exports = {
  createUserSchema,
};
