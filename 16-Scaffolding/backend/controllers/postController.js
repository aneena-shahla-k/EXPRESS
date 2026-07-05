const Post = require("../models/Post");

//CREATE
exports.createPost = async (req, res) => {
    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        image: req.file ? req.file.filename : "",
    });

    await post.save();
    res.json(post);
};

//READ ALL
exports.getPosts = async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
};

//READ SINGLE
exports.getPostById = async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.json(post);
};

//UPDATE
exports.updatePost = async (req, res) => {
    const updatedData = {
        title: req.body.title,
        content: req.body.content,
    };

    if (req.file) {
        updatedData.image = req.file.filename;
    }

    const updated = await Post.findByIdAndUpdate(
        req.params.id,
        updatedData,
        { new: true }
    );

    res.json(updated);
};

//DELETE
exports.deletePost = async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted successfully" });
};