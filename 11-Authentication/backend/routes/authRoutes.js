const express = require("express");
const router = express.Router();
const { register, login, getMe } = require("../controllers/authController");

// Destructure both middlewares
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);

// Any logged-in user can access this
router.get("/user", authMiddleware, getMe);

// Example Admin Only Route: Chained middlewares
router.get("/admin-dashboard", authMiddleware, adminMiddleware, (req, res) => {
    res.json({ message: "Welcome to the secret Admin Dashboard!" });
});

module.exports = router;
