const prisma = require("../config/db");

exports.createLesson = async (req, res) => {
  try {
    const { title, description } = req.body;
const mentorId = req.user.id;
if (!title || typeof title !== "string" || title.trim() === "") {
  return res.status(400).json({ message: "Lesson title is required" });
}

if (!description || typeof description !== "string" || description.trim() === "") {
  return res.status(400).json({ message: "Lesson description is required" });
}
    const lesson = await prisma.lesson.create({
      data: {
        title,
        description,
        mentorId
      }
    });

    res.json({
      message: "Lesson created",
      lesson
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getLessons = async (req, res) => {
  try {

    const lessons = await prisma.lesson.findMany({
      include: {
        mentor: true
      }
    });

    res.json(lessons);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getLesson = async (req, res) => {
  try {

    const { id } = req.params;

    const lesson = await prisma.lesson.findUnique({
      where: { id: parseInt(id) },
      include: {
        mentor: true,
        sessions: true
      }
    });

    res.json(lesson);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};