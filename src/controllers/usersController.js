const usersService = require('../services/usersService');

const postUserHandler = async (req, res) => {
  const id = await usersService.addUser(req.body);
  return res.status(201).json({
    status: 'success',
    data: { id },
  });
};

const getUserByIdHandler = async (req, res) => {
  const user = await usersService.getUserById(req.params.id);
  return res.status(200).json({
    status: 'success',
    data: user,
  });
};

module.exports = {
  postUserHandler,
  getUserByIdHandler,
};
