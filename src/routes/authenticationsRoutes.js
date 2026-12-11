const express = require('express');
const {
  postAuthenticationHandler,
  putAuthenticationHandler,
  deleteAuthenticationHandler,
} = require('../controllers/authenticationsController');
const authenticateToken = require('../middleware/auth');
const validate = require('../middleware/validate');
const { postAuthSchema, refreshTokenSchema } = require('../validator');

const router = express.Router();

router.post('/', validate(postAuthSchema), postAuthenticationHandler);
router.put('/', validate(refreshTokenSchema), putAuthenticationHandler);
router.delete('/', authenticateToken, validate(refreshTokenSchema), deleteAuthenticationHandler);

module.exports = router;
