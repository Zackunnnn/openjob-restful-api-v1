const crypto = require('crypto');
const bcrypt = require('bcrypt');
const pool = require('../config/database');
const { InvariantError, NotFoundError, AuthenticationError } = require('../exceptions');

const addUser = async ({ name, email, password, role }) => {
  const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rowCount > 0) {
    throw new InvariantError('Email sudah digunakan');
  }

  const id = `user-${crypto.randomUUID()}`;
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    'INSERT INTO users (id, name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id',
    [id, name, email, hashedPassword, role],
  );

  return result.rows[0].id;
};

const getUserById = async (id) => {
  const result = await pool.query(
    'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1',
    [id],
  );
  if (result.rowCount === 0) {
    throw new NotFoundError('User tidak ditemukan');
  }
  return result.rows[0];
};

const verifyUserCredential = async (email, password) => {
  const result = await pool.query('SELECT id, password FROM users WHERE email = $1', [email]);
  if (result.rowCount === 0) {
    throw new AuthenticationError('Kredensial yang Anda berikan salah');
  }

  const { id, password: hashedPassword } = result.rows[0];
  const match = await bcrypt.compare(password, hashedPassword);
  if (!match) {
    throw new AuthenticationError('Kredensial yang Anda berikan salah');
  }

  return id;
};

module.exports = {
  addUser,
  getUserById,
  verifyUserCredential,
};
