const Student = require('../models/Student.js');


// GET /api/students - Get all students

async function getAllStudents(req, res) {
  try {
    const students = await Student.find();
    res.status(200).json({ count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/students/:id - Get a student by ID
async function getStudentById(req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json({ data: student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// POST /api/students - Create a new student
async function createStudent(req, res) {
  try {
    const newStudent = await Student.create(req.body);
    res.status(201).json({ message: "Student created", data: newStudent });
  } catch (err) {
    // Mongoose validation errors (e.g. missing required field) land here
    res.status(400).json({ error: err.message });
  }
}

// PUT /api/students/:id - Update a student by ID
async function updateStudent(req, res) {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json({ message: "Student updated", data: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}


// DELETE /api/students/:id - Delete a student by ID
async function deleteStudent(req, res) {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted", data: deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
