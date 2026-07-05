// === Add Teacher Models ===
const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    name: { type: String, required:true },
    email: { type: String, required:true, unique:true },
    password: { type: String, required:true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
    subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    role: { type: String, default: "teacher"}
});
module.exports = mongoose.model("Teacher", teacherSchema);
