const express = require("express");
const router = express.Router();
const controller = require("../controllers/postController");
const upload = require("../middleware/upload");

router.post("/", upload.single("image"), controller.createPost);

router.get("/", controller.getPosts);

router.get("/:id", controller.getPostById);

router.put("/:id", upload.single("image"), controller.updatePost);

router.delete("/:id", controller.deletePost);

module.exports = router;