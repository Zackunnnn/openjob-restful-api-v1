const categoriesService = require('../services/categoriesService');

const postCategoryHandler = async (req, res) => {
  const id = await categoriesService.addCategory(req.body);
  return res.status(201).json({
    status: 'success',
    data: { id },
  });
};

const getCategoriesHandler = async (req, res) => {
  const categories = await categoriesService.getCategories();
  return res.status(200).json({
    status: 'success',
    data: { categories },
  });
};

const getCategoryByIdHandler = async (req, res) => {
  const category = await categoriesService.getCategoryById(req.params.id);
  return res.status(200).json({
    status: 'success',
    data: category,
  });
};

const putCategoryByIdHandler = async (req, res) => {
  await categoriesService.editCategoryById(req.params.id, req.body);
  return res.status(200).json({
    status: 'success',
    message: 'Category berhasil diperbarui',
  });
};

const deleteCategoryByIdHandler = async (req, res) => {
  await categoriesService.deleteCategoryById(req.params.id);
  return res.status(200).json({
    status: 'success',
    message: 'Category berhasil dihapus',
  });
};

module.exports = {
  postCategoryHandler,
  getCategoriesHandler,
  getCategoryByIdHandler,
  putCategoryByIdHandler,
  deleteCategoryByIdHandler,
};
