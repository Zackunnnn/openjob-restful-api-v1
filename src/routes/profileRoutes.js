const express = require('express');
const {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
} = require('../controllers/profileController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getProfileHandler);
router.get('/applications', getProfileApplicationsHandler);
router.get('/bookmarks', getProfileBookmarksHandler);

module.exports = router;
