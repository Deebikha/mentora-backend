const prisma = require("../config/db");

exports.createBooking = async (req, res) => {
  try {

    const { studentId, lessonId } = req.body;

    const booking = await prisma.booking.create({
      data: {
        studentId,
        lessonId
      }
    });

    res.json({
      message: "Lesson booked successfully",
      booking
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getBookings = async (req, res) => {
  try {

    const bookings = await prisma.booking.findMany({
      include: {
        student: true,
        lesson: true
      }
    });

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.deleteBooking = async (req, res) => {
  try {

    const id = parseInt(req.params.id);

    await prisma.booking.delete({
      where: { id }
    });

    res.json({
      message: "Booking deleted"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};