const express = require('express');
const teacherController = require('../controllers/teacher.controller');

const router = express.Router();

router.get('/', (req, res) => teacherController.getTeacherList(req, res));
router.get('/:id', (req, res) => teacherController.getTeacherById(req, res));

module.exports = router;
