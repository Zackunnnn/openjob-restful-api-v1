const pool = require('../config/database');
const { InvariantError } = require('../exceptions');

const addRefreshToken = async (token) => {
  await pool.query('INSERT INTO authentications (token) VALUES ($1)', [token]);
};

const verifyRefreshToken = async (token) => {
  const result = await pool.query('SELECT token FROM authentications WHERE token = $1', [token]);
  if (result.rowCount === 0) {
    throw new InvariantError('Refresh token tidak valid');
  }
};

const deleteRefreshToken = async (token) => {
  const result = await pool.query('DELETE FROM authentications WHERE token = $1 RETURNING token', [token]);
  if (result.rowCount === 0) {
    throw new InvariantError('Refresh token tidak ditemukan');
  }
};

module.exports = {
  addRefreshToken,
  verifyRefreshToken,
  deleteRefreshToken,
};
