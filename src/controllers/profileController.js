const usersService = require('../services/usersService');
const applicationsService = require('../services/applicationsService');
const bookmarksService = require('../services/bookmarksService');

const getProfileHandler = async (req, res) => {
  const user = await usersService.getUserById(req.auth.id);
  return res.status(200).json({
    status: 'success',
    data: user,
  });
};

const getProfileApplicationsHandler = async (req, res) => {
  const applications = await applicationsService.getApplicationsByUserId(req.auth.id);
  return res.status(200).json({
    status: 'success',
    data: { applications },
  });
};

const getProfileBookmarksHandler = async (req, res) => {
  const bookmarks = await bookmarksService.getBookmarksByUserId(req.auth.id);
  return res.status(200).json({
    status: 'success',
    data: { bookmarks },
  });
};

module.exports = {
  getProfileHandler,
  getProfileApplicationsHandler,
  getProfileBookmarksHandler,
};
