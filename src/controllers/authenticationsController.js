const jwt = require('jsonwebtoken');
const usersService = require('../services/usersService');
const authenticationsService = require('../services/authenticationsService');
const { InvariantError } = require('../exceptions');

const postAuthenticationHandler = async (req, res) => {
  const { email, password } = req.body;
  const id = await usersService.verifyUserCredential(email, password);

  const accessToken = jwt.sign({ id }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
  const refreshToken = jwt.sign({ id }, process.env.REFRESH_TOKEN_KEY);

  await authenticationsService.addRefreshToken(refreshToken);

  return res.status(200).json({
    status: 'success',
    data: {
      accessToken,
      refreshToken,
    },
  });
};

const putAuthenticationHandler = async (req, res) => {
  const { refreshToken } = req.body;
  await authenticationsService.verifyRefreshToken(refreshToken);

  let payload;
  try {
    payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
  } catch {
    throw new InvariantError('Refresh token tidak valid');
  }

  const accessToken = jwt.sign({ id: payload.id }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });

  return res.status(200).json({
    status: 'success',
    data: {
      accessToken,
    },
  });
};

const deleteAuthenticationHandler = async (req, res) => {
  const { refreshToken } = req.body;
  await authenticationsService.verifyRefreshToken(refreshToken);
  await authenticationsService.deleteRefreshToken(refreshToken);

  return res.status(200).json({
    status: 'success',
    message: 'Refresh token berhasil dihapus',
  });
};

module.exports = {
  postAuthenticationHandler,
  putAuthenticationHandler,
  deleteAuthenticationHandler,
};
