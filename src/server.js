const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sessionRoutes = require ("./routes/sessionRoutes.js");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const llmRoutes = require("./routes/llmRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");
const rateLimit = require("express-rate-limit");
const app = express();
const llmLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // limit each IP to 5 requests
  message: {
    message: "Too many AI requests, please try again later."
  }
});
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mentora Backend Running");
});
app.use("/sessions", sessionRoutes);
app.use("/auth", authRoutes);
app.use("/students", studentRoutes);
app.use("/lessons", lessonRoutes);
app.use("/bookings", bookingRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/llm", llmLimiter, llmRoutes);
const PORT = process.env.PORT || 5000;
const prisma = require("./config/db");

async function testDB() {
  await prisma.$connect();
  console.log("Database connected successfully");
}

testDB();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});