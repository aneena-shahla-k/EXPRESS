const express = require("express");
const router = express.Router();
const teacherController = require("../controllers/teacherController");

router.post("/add-teacher/add", teacherController.addTeacher);
router.get("/add-teacher", teacherController.getTeachers);

module.exports = router;
