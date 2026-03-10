const prisma = require("../config/db");

exports.getParentDashboard = async (req, res) => {
  try {
    const parentId = parseInt(req.params.parentId);

const parent = await prisma.user.findUnique({
  where: { id: parentId },
  select: {
    id: true,
    name: true,
    email: true,
    role: true,
    students: {
      include: {
        bookings: {
          include: {
            lesson: true
          }
        }
      }
    }
  }
});

    res.json(parent);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};