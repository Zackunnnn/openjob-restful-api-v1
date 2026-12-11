const express = require('express');
const {
  postCategoryHandler,
  getCategoriesHandler,
  getCategoryByIdHandler,
  putCategoryByIdHandler,
  deleteCategoryByIdHandler,
} = require('../controllers/categoriesController');
const authenticateToken = require('../middleware/auth');
const validate = require('../middleware/validate');
const { categorySchema } = require('../validator');

const router = express.Router();

router.get('/', getCategoriesHandler);
router.get('/:id', getCategoryByIdHandler);
router.post('/', authenticateToken, validate(categorySchema), postCategoryHandler);
router.put('/:id', authenticateToken, validate(categorySchema), putCategoryByIdHandler);
router.delete('/:id', authenticateToken, deleteCategoryByIdHandler);

module.exports = router;
