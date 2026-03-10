const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  deleteBooking
} = require("../controllers/bookingController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Only parents can create bookings
router.post("/create", authMiddleware, roleMiddleware("parent"), createBooking);

// Only parents can see their bookings
router.get("/", authMiddleware, roleMiddleware("parent"), getBookings);

// Only parents can delete bookings
router.delete("/:id", authMiddleware, roleMiddleware("parent"), deleteBooking);

module.exports = router;