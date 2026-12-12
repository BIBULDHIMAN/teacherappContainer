const AppError = require('../utils/appError');

const TEACHERS = [
  { id: 1, name: 'Dr. Anita Sharma', subject: 'Mathematics', email: 'anita.sharma@school.edu' },
  { id: 2, name: 'Prof. Rajesh Verma', subject: 'Physics', email: 'rajesh.verma@school.edu' },
  { id: 3, name: 'Meera Iyer', subject: 'Computer Science', email: 'meera.iyer@school.edu' },
  { id: 4, name: 'Meera Iyer', subject: 'Computer Science', email: 'meera.iyer@school.edu' },
  { id: 5, name: 'Rajesh Kumar', subject: 'Physics', email: 'rajeshkumar@gmail.com' },
];

class TeacherService {
  /**
   * Retrieve all teachers.
   * @returns {Promise<Array<{id: number, name: string, subject: string, email: string}>>}
   */
  async getTeacherList() {
    return TEACHERS.map((teacher) => ({ ...teacher }));
  }

  /**
   * Retrieve a single teacher by numeric ID.
   * @param {string|number} id
   * @returns {Promise<{id: number, name: string, subject: string, email: string}>}
   */
  async getTeacherById(id) {
    const teacherId = Number(id);

    if (!Number.isInteger(teacherId) || teacherId <= 0) {
      throw new AppError('Teacher ID must be a positive integer', 400);
    }

    const teacher = TEACHERS.find((item) => item.id === teacherId);

    if (!teacher) {
      throw new AppError(`Teacher with ID ${teacherId} not found`, 404);
    }

    return { ...teacher };
  }
}

module.exports = new TeacherService();
