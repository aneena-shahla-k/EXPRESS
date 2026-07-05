const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

// Routes Import ചെയ്യുന്നു
const authRoutes = require("./routes/authRoutes");
const classRoutes = require("./routes/classRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const studentRoutes = require("./routes/studentRoutes");
const markRoutes = require("./routes/markRoutes");

const app = express();

// 1. Database Connection
connectDB();

// 2. Global Middlewares
app.use(cors());
app.use(express.json());

// 3. Static Folder Setup (ഫോട്ടോസ് ആക്സസ് ചെയ്യാൻ)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 4. Routes Integration
// (നിങ്ങൾ മുൻപ് ഉപയോഗിച്ച അതേ URL പാത്തുകൾ നിലനിർത്താൻ വേണ്ടിയാണ് ഇങ്ങനെ നൽകിയിരിക്കുന്നത്)
app.use("/", authRoutes);          // /register, /login, /admin, /teacher-dashboard
app.use("/api", classRoutes);      // /api/add-class, /api/add-division, /api/get-classes-with-divisions...
app.use("/api", teacherRoutes);    // /api/add-teacher, /api/add-teacher/add
app.use("/api", studentRoutes);    // /api/students/add, /api/students, /api/reports/students-by-teacher
app.use("/api", markRoutes);       // /api/marks/bulk-save, /api/marks/filter, /api/reports/student-marks

// 5. Port Listening
const PORT = 5001;
app.listen(PORT, () => {
    console.log(`🚀 Server running smoothly on port ${PORT}`);
});
