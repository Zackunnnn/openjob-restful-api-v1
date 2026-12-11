const express = require('express');
const usersRoutes = require('./usersRoutes');
const authenticationsRoutes = require('./authenticationsRoutes');
const companiesRoutes = require('./companiesRoutes');
const categoriesRoutes = require('./categoriesRoutes');
const jobsRoutes = require('./jobsRoutes');
const applicationsRoutes = require('./applicationsRoutes');
const bookmarksRoutes = require('./bookmarksRoutes');
const profileRoutes = require('./profileRoutes');

const router = express.Router();

router.use('/users', usersRoutes);
router.use('/authentications', authenticationsRoutes);
router.use('/companies', companiesRoutes);
router.use('/categories', categoriesRoutes);
router.use('/jobs', jobsRoutes);
router.use('/applications', applicationsRoutes);
router.use('/bookmarks', bookmarksRoutes);
router.use('/profile', profileRoutes);

module.exports = router;
