const express = require("express");
const router = express.Router();
const markController = require("../controllers/markController");

router.post("/marks/bulk-save", markController.bulkSaveMarks);
router.get("/marks/filter", markController.filterMarks);

// Report Route
router.get("/reports/student-marks", markController.getStudentMarksReport);

module.exports = router;
