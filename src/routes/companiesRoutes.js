const express = require('express');
const {
  postCompanyHandler,
  getCompaniesHandler,
  getCompanyByIdHandler,
  putCompanyByIdHandler,
  deleteCompanyByIdHandler,
} = require('../controllers/companiesController');
const authenticateToken = require('../middleware/auth');
const validate = require('../middleware/validate');
const { companySchema } = require('../validator');

const router = express.Router();

router.get('/', getCompaniesHandler);
router.get('/:id', getCompanyByIdHandler);
router.post('/', authenticateToken, validate(companySchema), postCompanyHandler);
router.put('/:id', authenticateToken, validate(companySchema), putCompanyByIdHandler);
router.delete('/:id', authenticateToken, deleteCompanyByIdHandler);

module.exports = router;
