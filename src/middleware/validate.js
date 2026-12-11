const { InvariantError } = require('../exceptions');

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body);
  if (error) {
    throw new InvariantError(error.message);
  }
  req.body = value;
  next();
};

module.exports = validate;
