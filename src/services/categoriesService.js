const crypto = require('crypto');
const pool = require('../config/database');
const { NotFoundError } = require('../exceptions');

const addCategory = async ({ name }) => {
  const id = `category-${crypto.randomUUID()}`;
  const result = await pool.query(
    'INSERT INTO categories (id, name) VALUES ($1, $2) RETURNING id',
    [id, name],
  );
  return result.rows[0].id;
};

const getCategories = async () => {
  const result = await pool.query('SELECT * FROM categories ORDER BY created_at DESC');
  return result.rows;
};

const getCategoryById = async (id) => {
  const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Category tidak ditemukan');
  }
  return result.rows[0];
};

const editCategoryById = async (id, { name }) => {
  const result = await pool.query(
    'UPDATE categories SET name = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id',
    [name, id],
  );
  if (result.rowCount === 0) {
    throw new NotFoundError('Gagal memperbarui category. Id tidak ditemukan');
  }
};

const deleteCategoryById = async (id) => {
  const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Category gagal dihapus. Id tidak ditemukan');
  }
};

module.exports = {
  addCategory,
  getCategories,
  getCategoryById,
  editCategoryById,
  deleteCategoryById,
};
