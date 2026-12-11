const crypto = require('crypto');
const pool = require('../config/database');
const { NotFoundError } = require('../exceptions');

const addBookmark = async ({ userId, jobId }) => {
  const jobCheck = await pool.query('SELECT id FROM jobs WHERE id = $1', [jobId]);
  if (jobCheck.rowCount === 0) {
    throw new NotFoundError('Job tidak ditemukan');
  }

  const id = `bookmark-${crypto.randomUUID()}`;
  const result = await pool.query(
    'INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3) RETURNING id',
    [id, userId, jobId],
  );
  return result.rows[0].id;
};

const getBookmarksByUserId = async (userId) => {
  const result = await pool.query(
    'SELECT * FROM bookmarks WHERE user_id = $1 ORDER BY created_at DESC',
    [userId],
  );
  return result.rows;
};

const getBookmarkById = async ({ id, jobId, userId }) => {
  const result = await pool.query(
    'SELECT * FROM bookmarks WHERE id = $1 AND job_id = $2 AND user_id = $3',
    [id, jobId, userId],
  );
  if (result.rowCount === 0) {
    throw new NotFoundError('Bookmark tidak ditemukan');
  }
  return result.rows[0];
};

const deleteBookmark = async ({ jobId, userId }) => {
  const result = await pool.query(
    'DELETE FROM bookmarks WHERE job_id = $1 AND user_id = $2 RETURNING id',
    [jobId, userId],
  );
  if (result.rowCount === 0) {
    throw new NotFoundError('Bookmark gagal dihapus. Id tidak ditemukan');
  }
};

module.exports = {
  addBookmark,
  getBookmarksByUserId,
  getBookmarkById,
  deleteBookmark,
};
