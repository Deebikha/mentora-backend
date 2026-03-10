const prisma = require("../config/db");

exports.createStudent = async (req, res) => {
  try {
    const { name, age } = req.body;

    if (!name || typeof name !== "string" || name.trim() === "") {
  return res.status(400).json({ message: "Valid student name is required" });
}

if (!age || typeof age !== "number" || age <= 0) {
  return res.status(400).json({ message: "Valid student age is required" });
}

    // Use the parent ID from JWT token
    const parentId = req.user.id;

    const student = await prisma.student.create({
      data: {
        name,
        age,
        parentId
      }
    });

    res.status(201).json({ message: "Student created", student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getStudents = async (req, res) => {
  try {

    const parentId = req.user.id;

    const students = await prisma.student.findMany({
      where: {
        parentId: parentId
      },
      include: {
        parent: true
      }
    });

    res.json(students);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getStudent = async (req, res) => {
  try {

    const id = parseInt(req.params.id);
    const parentId = req.user.id;

    const student = await prisma.student.findFirst({
      where: {
        id: id,
        parentId: parentId
      },
      include: {
        parent: true
      }
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};