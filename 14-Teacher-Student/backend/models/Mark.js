const mongoose = require("mongoose");
const markSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    studentName: { type: String, required: true },
    rollNo: { type: String, required: true },
    studentClass: { type: String, required: true },
    division: { type: String, required: true },
    subjectName: { type: String, required: true },
    marksObtained: { type: Number, required: true },
    maxMarks: { type: Number, default: 100 }
});
module.exports = mongoose.models.Mark || mongoose.model("Mark", markSchema);
