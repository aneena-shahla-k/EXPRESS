const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const TeacherModel = require("../models/Teacher");
const { SECRET } = require("../middleware/auth"); // Secret key middleware-ൽ നിന്നാണ് എടുക്കുന്നത്

// Admin Register
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashed, role: role || "admin" });
        await user.save();
        res.json({ msg: "Admin Registered Successfully" });
    } catch (err) {
        res.status(500).json({ msg: "Registration failed", error: err.message });
    }
};

// Login (Both Admin & Teacher)
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ msg: "Please enter all fields" });
        }

        let user = await User.findOne({ email });
        let role = "admin";

        if (!user) {
            user = await TeacherModel.findOne({ email });
            role = "teacher";
        }

        if (!user) {
            return res.status(400).json({ msg: "User does not exist" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid credentials" });
        }
        const token = jwt.sign(
            { id: user._id, role: role }, 
            SECRET, 
            { expiresIn: "1h" }
        );
        res.json({ 
            token, 
            role: role,
            name: user.name 
        });

    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
};
