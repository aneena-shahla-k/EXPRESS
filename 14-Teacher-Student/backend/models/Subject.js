// === Add Subject Models ===
const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
    subjectName: { type: String, required: true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true}
});
module.exports = mongoose.model("Subject", subjectSchema);