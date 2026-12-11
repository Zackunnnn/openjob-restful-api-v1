const bookmarksService = require('../services/bookmarksService');

const postBookmarkHandler = async (req, res) => {
  const id = await bookmarksService.addBookmark({
    userId: req.auth.id,
    jobId: req.params.jobId,
  });
  return res.status(201).json({
    status: 'success',
    data: { id },
  });
};

const getBookmarksHandler = async (req, res) => {
  const bookmarks = await bookmarksService.getBookmarksByUserId(req.auth.id);
  return res.status(200).json({
    status: 'success',
    data: { bookmarks },
  });
};

const getBookmarkByIdHandler = async (req, res) => {
  const bookmark = await bookmarksService.getBookmarkById({
    id: req.params.id,
    jobId: req.params.jobId,
    userId: req.auth.id,
  });
  return res.status(200).json({
    status: 'success',
    data: bookmark,
  });
};

const deleteBookmarkHandler = async (req, res) => {
  await bookmarksService.deleteBookmark({
    jobId: req.params.jobId,
    userId: req.auth.id,
  });
  return res.status(200).json({
    status: 'success',
    message: 'Bookmark berhasil dihapus',
  });
};

module.exports = {
  postBookmarkHandler,
  getBookmarksHandler,
  getBookmarkByIdHandler,
  deleteBookmarkHandler,
};
