const mongoose= require("mongoose");

const postSchema = new mongoose.Schema({
    title: String,
    content:String,
    image: String,
}, { timestamp: true });

module.exports = mongoose.model("Post", postSchema);