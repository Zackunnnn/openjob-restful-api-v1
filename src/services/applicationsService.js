const crypto = require('crypto');
const pool = require('../config/database');
const { NotFoundError } = require('../exceptions');

const addApplication = async ({ user_id, job_id, status }) => {
  const userCheck = await pool.query('SELECT id FROM users WHERE id = $1', [user_id]);
  if (userCheck.rowCount === 0) {
    throw new NotFoundError('User tidak ditemukan');
  }

  const jobCheck = await pool.query('SELECT id FROM jobs WHERE id = $1', [job_id]);
  if (jobCheck.rowCount === 0) {
    throw new NotFoundError('Job tidak ditemukan');
  }

  const id = `app-${crypto.randomUUID()}`;
  const result = await pool.query(
    'INSERT INTO applications (id, user_id, job_id, status) VALUES ($1, $2, $3, $4) RETURNING id',
    [id, user_id, job_id, status],
  );
  return result.rows[0].id;
};

const getApplications = async () => {
  const result = await pool.query('SELECT * FROM applications ORDER BY created_at DESC');
  return result.rows;
};

const getApplicationById = async (id) => {
  const result = await pool.query('SELECT * FROM applications WHERE id = $1', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Application tidak ditemukan');
  }
  return result.rows[0];
};

const getApplicationsByUserId = async (userId) => {
  const result = await pool.query(
    'SELECT * FROM applications WHERE user_id = $1 ORDER BY created_at DESC',
    [userId],
  );
  return result.rows;
};

const getApplicationsByJobId = async (jobId) => {
  const result = await pool.query(
    'SELECT * FROM applications WHERE job_id = $1 ORDER BY created_at DESC',
    [jobId],
  );
  return result.rows;
};

const editApplicationStatusById = async (id, { status }) => {
  const result = await pool.query(
    'UPDATE applications SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id',
    [status, id],
  );
  if (result.rowCount === 0) {
    throw new NotFoundError('Gagal memperbarui application. Id tidak ditemukan');
  }
};

const deleteApplicationById = async (id) => {
  const result = await pool.query('DELETE FROM applications WHERE id = $1 RETURNING id', [id]);
  if (result.rowCount === 0) {
    throw new NotFoundError('Application gagal dihapus. Id tidak ditemukan');
  }
};

module.exports = {
  addApplication,
  getApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  editApplicationStatusById,
  deleteApplicationById,
};
