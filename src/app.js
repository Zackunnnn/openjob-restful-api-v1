const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', routes);

app.use((req, res) => {
  res.status(404).json({
    status: 'failed',
    message: 'Resource not found',
  });
});

app.use(errorHandler);

module.exports = app;
