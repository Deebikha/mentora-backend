const prisma = require("../config/db");

exports.createSession = async (req, res) => {
  try {
    const { lessonId, topic, notes, date } = req.body;

    const summary =
      "Lesson summary: The student studied " +
      topic +
      ". Key notes: " +
      notes.substring(0, 120) +
      "...";

    const session = await prisma.session.create({
      data: {
        lessonId,
        topic,
        notes,
        summary,
        date: new Date(date)
      }
    });

    res.json({
      message: "Session created",
      session
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const sessions = await prisma.session.findMany({
      include: { lesson: true }
    });

    res.json(sessions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

exports.getSessionsByLesson = async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonId);

    const sessions = await prisma.session.findMany({
      where: { lessonId }
    });

    res.json(sessions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteSession = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.session.delete({
      where: { id }
    });

    res.json({ message: "Session deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};