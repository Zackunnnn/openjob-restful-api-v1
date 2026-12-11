const express = require('express');
const { getBookmarksHandler } = require('../controllers/bookmarksController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, getBookmarksHandler);

module.exports = router;
