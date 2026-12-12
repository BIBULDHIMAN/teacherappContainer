const express = require('express');
const teacherRoutes = require('./routes/teacher.routes');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());
app.use('/api/teachers', teacherRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
