const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET_KEY = process.env.JWT_SECRET || "4fbc8c989c80131553eea2d20c3ffb9f322db01665dacdf9f68fd9112021d84c";

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        // System rule: Automatically make them an admin if they use a company admin email
        let assignedRole = "user";
        if (email.endsWith("@admin.com") || email.endsWith("@company.com")) {
            assignedRole = "admin";
        }

        const newUser = new User({ 
            name, 
            email, 
            password: hashedPassword, 
            role: assignedRole // Overrides default with our backend logic
        });
        
        await newUser.save();
        res.status(201).json({ message: `Registered successfully as ${assignedRole}` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found" });

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) return res.status(400).json({ message: "Invalid credentials" });

        // CRITICAL CHANGE: Include user.role in the token payload!
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            SECRET_KEY, 
            { expiresIn: "1h" }
        );

        res.json({ 
            token, 
            user: { id: user._id, name: user.name, email: user.email, role: user.role } 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });

        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
