const crypto = require('crypto');
const pool = require('../config/database');
const { NotFoundError } = require('../exceptions');

const BASE_SELECT = `
  SELECT j.*, c.name AS company_name, cat.name AS category_name
  FROM jobs j
  JOIN companies c ON j.company_id = c.id
  JOIN categories cat ON j.category_id = cat.id
`;

const addJob = async (payload) => {
  const companyCheck = await pool.query('SELECT id FROM companies WHERE id = $1', [payload.company_id]);
  if (companyCheck.rowCount === 0) {
    throw new NotFoundError('Company tidak ditemukan');
  }

  const categoryCheck = await pool.query('SELECT id FROM categories WHERE id = $1', [payload.category_id]);
  if (categoryCheck.rowCount === 0) {
    throw new NotFoundError('Category tidak ditemukan');
  }

  const id = `job-${crypto.randomUUID()}`;
  const result = await pool.query(
    `INSERT INTO jobs (
      id, company_id, category_id, title, description, job_type,
      experience_level, location_type, location_city, salary_min,
      salary_max, is_salary_visible, status
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id`,
    [
      id,
      payload.company_id,
      payload.category_id,
      payload.title,
      payload.description,
      payload.job_type,
      payload.experience_level,
      payload.location_type,
      payload.location_city ?? null,
      payload.salary_min ?? null,
      payload.salary_max ?? null,
      payload.is_salary_visible,
      payload.status,
    ],
  );

  return result.rows[0].id;
};

const getJobs = async ({ title, companyName } = {}) => {
  const conditions = [];
  const values = [];

  if (title && title.trim() !== '') {
    values.push(`%${title.trim()}%`);
    conditions.push(`j.title ILIKE $${values.length}`);
  }

  if (companyName && companyName.trim() !== '') {
    values.push(`%${companyName.trim()}%`);
    conditions.push(`c.name ILIKE $${values.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const query = `${BASE_SELECT} ${whereClause} ORDER BY j.created_at DESC`;
  const result = await pool.query(query, values);
  return result.rows;
};

const getJobsByCompanyId = async (companyId) => {
  const result = await pool.query(
    `${BASE_SELECT} WHERE j.company_id = $1 ORDER BY j.created_at DESC`,
    [companyId],
  );
  return result.rows;
};

const getJobsByCategoryId = async (categoryId) => {
  const result = await pool.query(
    `${BASE_SELECT} WHERE j.category_id = $1 ORDER BY j.created_at DESC`,
    [categoryId],
  );
  return result.rows;
};

const getJobById = async (id) => {
  const result = await pool.query(`${BASE_SELECT} WHERE j.id = $1`, [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Job tidak ditemukan');
  }
  return result.rows[0];
};

const editJobById = async (id, payload) => {
  const result = await pool.query(
    `UPDATE jobs SET
      company_id = $1, category_id = $2, title = $3, description = $4,
      job_type = $5, experience_level = $6, location_type = $7, location_city = $8,
      salary_min = $9, salary_max = $10, is_salary_visible = $11, status = $12,
      updated_at = CURRENT_TIMESTAMP
     WHERE id = $13 RETURNING id`,
    [
      payload.company_id,
      payload.category_id,
      payload.title,
      payload.description,
      payload.job_type,
      payload.experience_level,
      payload.location_type,
      payload.location_city ?? null,
      payload.salary_min ?? null,
      payload.salary_max ?? null,
      payload.is_salary_visible,
      payload.status,
      id,
    ],
  );
  if (result.rowCount === 0) {
    throw new NotFoundError('Gagal memperbarui job. Id tidak ditemukan');
  }
};

const deleteJobById = async (id) => {
  const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Job gagal dihapus. Id tidak ditemukan');
  }
};

module.exports = {
  addJob,
  getJobs,
  getJobsByCompanyId,
  getJobsByCategoryId,
  getJobById,
  editJobById,
  deleteJobById,
};
