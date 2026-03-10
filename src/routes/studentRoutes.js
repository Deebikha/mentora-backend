const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("parent"),
  studentController.createStudent
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("parent"),
  studentController.getStudents
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("parent"),
  studentController.getStudent
);

module.exports = router;