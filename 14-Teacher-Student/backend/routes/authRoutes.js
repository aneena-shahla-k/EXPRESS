const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { authMiddleware, roleMiddleware } = require("../middleware/auth");

// Public Routes
router.post("/register", authController.register);
router.post("/login", authController.login);

// Protected Dashboard Routes
router.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {
    res.json({ msg: "Welcome to Admin Panel" });
});

router.get("/teacher-dashboard", authMiddleware, roleMiddleware("teacher"), (req, res) => {
    res.json({ msg: "Welcome to Teacher Panel" });
});

module.exports = router;
