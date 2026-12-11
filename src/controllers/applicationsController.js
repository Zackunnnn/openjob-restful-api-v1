const applicationsService = require('../services/applicationsService');

const postApplicationHandler = async (req, res) => {
  const user_id = req.body.user_id || req.auth.id;
  const id = await applicationsService.addApplication({
    user_id,
    job_id: req.body.job_id,
    status: req.body.status,
  });
  return res.status(201).json({
    status: 'success',
    data: { id },
  });
};

const getApplicationsHandler = async (req, res) => {
  const applications = await applicationsService.getApplications();
  return res.status(200).json({
    status: 'success',
    data: { applications },
  });
};

const getApplicationByIdHandler = async (req, res) => {
  const application = await applicationsService.getApplicationById(req.params.id);
  return res.status(200).json({
    status: 'success',
    data: application,
  });
};

const getApplicationsByUserIdHandler = async (req, res) => {
  const applications = await applicationsService.getApplicationsByUserId(req.params.userId);
  return res.status(200).json({
    status: 'success',
    data: { applications },
  });
};

const getApplicationsByJobIdHandler = async (req, res) => {
  const applications = await applicationsService.getApplicationsByJobId(req.params.jobId);
  return res.status(200).json({
    status: 'success',
    data: { applications },
  });
};

const putApplicationStatusByIdHandler = async (req, res) => {
  await applicationsService.editApplicationStatusById(req.params.id, req.body);
  return res.status(200).json({
    status: 'success',
    message: 'Application berhasil diperbarui',
  });
};

const deleteApplicationByIdHandler = async (req, res) => {
  await applicationsService.deleteApplicationById(req.params.id);
  return res.status(200).json({
    status: 'success',
    message: 'Application berhasil dihapus',
  });
};

module.exports = {
  postApplicationHandler,
  getApplicationsHandler,
  getApplicationByIdHandler,
  getApplicationsByUserIdHandler,
  getApplicationsByJobIdHandler,
  putApplicationStatusByIdHandler,
  deleteApplicationByIdHandler,
};
