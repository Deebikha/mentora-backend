const express = require("express");
const router = express.Router();
const lessonController = require("../controllers/lessonController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Mentor only
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("mentor"),
  lessonController.createLesson
);

// Public or authenticated
router.get("/", authMiddleware, lessonController.getLessons);
router.get("/:id", authMiddleware, lessonController.getLesson);

module.exports = router;