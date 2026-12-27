// server/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const moduleRoutes = require("./routes/moduleRoutes");
const moduleStandaloneRoutes = require("./routes/moduleStandaloneRoutes");
const lectureRoutes = require("./routes/lectureRoutes");
const lectureStandaloneRoutes = require("./routes/lectureStandaloneRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const assignmentStandaloneRoutes = require("./routes/assignmentStandaloneRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const submissionStandaloneRoutes = require("./routes/submissionStandaloneRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json()); // parses incoming JSON bodies into req.body

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/courses/:courseId/modules", moduleRoutes);
app.use("/api/modules", moduleStandaloneRoutes);
app.use("/api/modules/:moduleId/lectures", lectureRoutes);
app.use("/api/lectures", lectureStandaloneRoutes);
app.use("/api/courses/:courseId/assignments", assignmentRoutes);
app.use("/api/assignments", assignmentStandaloneRoutes);
app.use("/api/assignments/:assignmentId/submissions", submissionRoutes);
app.use("/api/submissions", submissionStandaloneRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));  