const Student = require("../models/student.model");

exports.createStudent = async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
};

exports.getStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};
