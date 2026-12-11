const express = require('express');
const { postUserHandler, getUserByIdHandler } = require('../controllers/usersController');
const validate = require('../middleware/validate');
const { createUserSchema } = require('../validator');

const router = express.Router();

router.post('/', validate(createUserSchema), postUserHandler);
router.get('/:id', getUserByIdHandler);

module.exports = router;
