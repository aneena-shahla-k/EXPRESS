const express = require("express");
const router = express.Router();
const classController = require("../controllers/classController");

// Class Routes
router.post("/add-class/add", classController.addClass);
router.get("/add-class", classController.getClasses);

// Division Routes
router.post("/add-division/add", classController.addDivision);
router.get("/add-division", classController.getDivisions);

// Subject Routes
router.post("/add-subject/add", classController.addSubject);
router.get("/add-subject", classController.getSubjects);

// Structured Route for Dropdowns
router.get("/get-classes-with-divisions", classController.getClassesWithDivisions);

module.exports = router;
