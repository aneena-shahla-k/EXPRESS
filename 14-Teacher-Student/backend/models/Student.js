
// === Student Model  ===
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    studentClass: { type: String, required: true },
    division: { type: String, required: true },
    rollNo: { type: String, required: true },
    studentPhoto: { type: String },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" } 
});
module.exports = mongoose.model("Student", studentSchema);
