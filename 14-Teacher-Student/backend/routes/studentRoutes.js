const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const upload = require("../middleware/upload"); // Multer middleware

// Student Core Routes
router.post("/students/add", upload.single("studentPhoto"), studentController.addStudent);
router.get("/students", studentController.getStudents);

// Report Route
router.get("/reports/students-by-teacher", studentController.getStudentsByTeacherReport);

module.exports = router;
