const express = require('express');
const {
  postJobHandler,
  getJobsHandler,
  getJobsByCompanyIdHandler,
  getJobsByCategoryIdHandler,
  getJobByIdHandler,
  putJobByIdHandler,
  deleteJobByIdHandler,
} = require('../controllers/jobsController');
const {
  postBookmarkHandler,
  getBookmarkByIdHandler,
  deleteBookmarkHandler,
} = require('../controllers/bookmarksController');
const authenticateToken = require('../middleware/auth');
const validate = require('../middleware/validate');
const { jobSchema } = require('../validator');

const router = express.Router();

router.get('/', getJobsHandler);
router.get('/company/:companyId', getJobsByCompanyIdHandler);
router.get('/category/:categoryId', getJobsByCategoryIdHandler);
router.get('/:id', getJobByIdHandler);

router.post('/', authenticateToken, validate(jobSchema), postJobHandler);
router.put('/:id', authenticateToken, validate(jobSchema), putJobByIdHandler);
router.delete('/:id', authenticateToken, deleteJobByIdHandler);

router.post('/:jobId/bookmark', authenticateToken, postBookmarkHandler);
router.get('/:jobId/bookmark/:id', authenticateToken, getBookmarkByIdHandler);
router.delete('/:jobId/bookmark', authenticateToken, deleteBookmarkHandler);

module.exports = router;
