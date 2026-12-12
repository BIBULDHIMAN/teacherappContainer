const teacherService = require('../services/teacher.service');

class TeacherController {
  /**
   * GET /api/teachers
   */
  async getTeacherList(req, res) {
    const teachers = await teacherService.getTeacherList();
    res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers,
    });
  }

  /**
   * GET /api/teachers/:id
   */
  async getTeacherById(req, res) {
    const teacher = await teacherService.getTeacherById(req.params.id);
    res.status(200).json({
      success: true,
      data: teacher,
    });
  }
}

module.exports = new TeacherController();
