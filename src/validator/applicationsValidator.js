const Joi = require('joi');

const createApplicationSchema = Joi.object({
  user_id: Joi.string().trim().min(1),
  job_id: Joi.string().trim().min(1).required(),
  status: Joi.string().trim().min(1).default('pending'),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string().trim().min(1).required(),
});

module.exports = {
  createApplicationSchema,
  updateApplicationSchema,
};
