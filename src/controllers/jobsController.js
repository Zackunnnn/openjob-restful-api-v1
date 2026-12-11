const jobsService = require('../services/jobsService');

const postJobHandler = async (req, res) => {
  const id = await jobsService.addJob(req.body);
  return res.status(201).json({
    status: 'success',
    data: { id },
  });
};

const getJobsHandler = async (req, res) => {
  const { title, 'company-name': companyName } = req.query;
  const jobs = await jobsService.getJobs({ title, companyName });
  return res.status(200).json({
    status: 'success',
    data: { jobs },
  });
};

const getJobsByCompanyIdHandler = async (req, res) => {
  const jobs = await jobsService.getJobsByCompanyId(req.params.companyId);
  return res.status(200).json({
    status: 'success',
    data: { jobs },
  });
};

const getJobsByCategoryIdHandler = async (req, res) => {
  const jobs = await jobsService.getJobsByCategoryId(req.params.categoryId);
  return res.status(200).json({
    status: 'success',
    data: { jobs },
  });
};

const getJobByIdHandler = async (req, res) => {
  const job = await jobsService.getJobById(req.params.id);
  return res.status(200).json({
    status: 'success',
    data: job,
  });
};

const putJobByIdHandler = async (req, res) => {
  await jobsService.editJobById(req.params.id, req.body);
  return res.status(200).json({
    status: 'success',
    message: 'Job berhasil diperbarui',
  });
};

const deleteJobByIdHandler = async (req, res) => {
  await jobsService.deleteJobById(req.params.id);
  return res.status(200).json({
    status: 'success',
    message: 'Job berhasil dihapus',
  });
};

module.exports = {
  postJobHandler,
  getJobsHandler,
  getJobsByCompanyIdHandler,
  getJobsByCategoryIdHandler,
  getJobByIdHandler,
  putJobByIdHandler,
  deleteJobByIdHandler,
};
