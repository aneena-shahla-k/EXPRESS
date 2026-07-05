// === Add Class Models ===
const mongoose = require("mongoose");
const classSchema = new mongoose.Schema({
    className: { type: String, required: true },
    classNumeric: { type: Number, required: true }
});
module.exports = mongoose.model("Class", classSchema);

