const express = require("express");
const router = express.Router();

const {
  createSession,
  getSessions,
  getSessionsByLesson,
  deleteSession
} = require("../controllers/sessionController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Only mentors can create sessions
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("mentor"),
  createSession
);

// Anyone logged in can view sessions
router.get("/", authMiddleware, getSessions);
router.get("/lesson/:lessonId", authMiddleware, getSessionsByLesson);

// Mentor can delete a session
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("mentor"),
  deleteSession
);

module.exports = router;