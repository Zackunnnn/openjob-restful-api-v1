const { createUserSchema } = require('./usersValidator');
const { postAuthSchema, refreshTokenSchema } = require('./authenticationsValidator');
const { companySchema } = require('./companiesValidator');
const { categorySchema } = require('./categoriesValidator');
const { jobSchema } = require('./jobsValidator');
const { createApplicationSchema, updateApplicationSchema } = require('./applicationsValidator');

module.exports = {
  createUserSchema,
  postAuthSchema,
  refreshTokenSchema,
  companySchema,
  categorySchema,
  jobSchema,
  createApplicationSchema,
  updateApplicationSchema,
};
