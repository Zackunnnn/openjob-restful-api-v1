const jwt = require('jsonwebtoken');
const { AuthenticationError } = require('../exceptions');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AuthenticationError('Missing or invalid authorization header');
  }

  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
    req.auth = { id: payload.id };
    next();
  } catch {
    throw new AuthenticationError('Invalid or expired access token');
  }
};

module.exports = authenticateToken;
