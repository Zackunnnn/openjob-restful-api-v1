const express = require('express');
const {
  postApplicationHandler,
  getApplicationsHandler,
  getApplicationByIdHandler,
  getApplicationsByUserIdHandler,
  getApplicationsByJobIdHandler,
  putApplicationStatusByIdHandler,
  deleteApplicationByIdHandler,
} = require('../controllers/applicationsController');
const authenticateToken = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createApplicationSchema, updateApplicationSchema } = require('../validator');

const router = express.Router();

router.use(authenticateToken);

router.post('/', validate(createApplicationSchema), postApplicationHandler);
router.get('/', getApplicationsHandler);
router.get('/user/:userId', getApplicationsByUserIdHandler);
router.get('/job/:jobId', getApplicationsByJobIdHandler);
router.get('/:id', getApplicationByIdHandler);
router.put('/:id', validate(updateApplicationSchema), putApplicationStatusByIdHandler);
router.delete('/:id', deleteApplicationByIdHandler);

module.exports = router;
