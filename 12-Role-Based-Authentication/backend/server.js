const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const app = express();
app.use(cors());
app.use(express.json());

//Mongodb connection
mongoose.connect("mongodb://127.0.0.1:27017/roleAuth")
    
const SECRET = "4b9313043c3536b85af541b6101d28beb7a89f57bcc050567db2376a62f323cc" //node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

//=== User Model ====
const userSchema = new mongoose.Schema({
    name : String,
    email: String,
    password: String,
    role: { type: String, default: "user" } //user or admin
});

const User = mongoose.model("User", userSchema);


//=== Middleware ===
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({msg: "No token"});

    try{
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ msg: "Invalid token"});
    }
};


//=== Role Middleware ===
const roleMiddleware = (role) => (req, res, next) => {
    if (req.user.role !== role) {
        return res.status(403).json({ msg: "Acess denied" });
    }
    next();
};


// === Register Route ===

app.post("/register", async (req, res) => {
    const { name, email, password, role } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = new User ({ 
        name,
        email, 
        password: hashed,
        role: role || "user"
      });

        await user.save();
        res.json({ msg: "User Registered" });
});
    

// ===  Login Route ===
app.post("/login", async (req, res) => {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "User not found" });

        const valid = await bcrypt.compare(password, user.password);
        if(!valid) return res.status(400).json({ msg: "Wrong Password" });

        const token = jwt.sign({ id: user._id, role:user.role }, SECRET, {expiresIn: "1h"});

        res.json({ token, role: user.role });
});

// === Protected Route ===
app.get("/dashboard", authMiddleware, (req, res) => {
    res.json({ msg: "User Dashboard" , user: req.user });
});

app.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {
    res.json({ msg: "Admin Panel" });
});

app.listen(5001, () => console.log("Server running"));





