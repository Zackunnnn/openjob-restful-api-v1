const companiesService = require('../services/companiesService');

const postCompanyHandler = async (req, res) => {
  const id = await companiesService.addCompany(req.body);
  return res.status(201).json({
    status: 'success',
    data: { id },
  });
};

const getCompaniesHandler = async (req, res) => {
  const companies = await companiesService.getCompanies();
  return res.status(200).json({
    status: 'success',
    data: { companies },
  });
};

const getCompanyByIdHandler = async (req, res) => {
  const company = await companiesService.getCompanyById(req.params.id);
  return res.status(200).json({
    status: 'success',
    data: company,
  });
};

const putCompanyByIdHandler = async (req, res) => {
  await companiesService.editCompanyById(req.params.id, req.body);
  return res.status(200).json({
    status: 'success',
    message: 'Company berhasil diperbarui',
  });
};

const deleteCompanyByIdHandler = async (req, res) => {
  await companiesService.deleteCompanyById(req.params.id);
  return res.status(200).json({
    status: 'success',
    message: 'Company berhasil dihapus',
  });
};

module.exports = {
  postCompanyHandler,
  getCompaniesHandler,
  getCompanyByIdHandler,
  putCompanyByIdHandler,
  deleteCompanyByIdHandler,
};
