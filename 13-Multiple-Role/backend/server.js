const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// 1. Uploads Folder Setup
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// 2. Multer Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

app.use("/uploads", express.static("uploads"));

// 3. Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/multipleAuth")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("DB Connection Error:", err));

const SECRET = "4b9313043c3536b85af541b6101d28beb7a89f57bcc050567db2376a62f323cc";

// 4. Models
const User = mongoose.model("User", new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "developer", "client"], default: "client" }
}));

const Project = mongoose.model("Project", new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    client: { type: String, required: true },
    status: { type: String, default: "Pending" },
    assignedDevId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    assignedDevName: { type: String, default: "Not Assigned" },
    progressNote: { type: String, default: "" },
    attachedFile: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now }
}));

// 5. Middleware
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "No token, authorization denied" });
    try {
        req.user = jwt.verify(token, SECRET);
        next();
    } catch (err) {
        res.status(401).json({ msg: "Token is not valid" });
    }
};

const roleMiddleware = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({ msg: "Access denied: Unauthorized role" });
    }
    next();
};

// 6. Routes

// --- Auth ---
app.post("/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashed, role });
        await user.save();
        res.status(201).json({ msg: "User Registered Successfully" });
    } catch (err) {
        res.status(400).json({ msg: "Registration failed", error: err.message });
    }
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({ msg: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: "1d" });
    res.json({ token, role: user.role, userId: user._id, userName: user.name });
});

// --- Admin Only ---

// 1. പ്രോജക്റ്റ് റിപ്പോർട്ടുകൾ എടുക്കാൻ (Report.js ഇതിലൂടെയാണ് ഡാറ്റ എടുക്കുന്നത്)
app.get("/api/reports", authMiddleware, roleMiddleware("admin"), async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ msg: "Error fetching reports" });
    }
});

// 2. ഡെവലപ്പർമാരുടെ ലിസ്റ്റ് എടുക്കാൻ
app.get("/api/developers", authMiddleware, roleMiddleware("admin"), async (req, res) => {
    try {
        const developers = await User.find({ role: "developer" }, "name _id");
        res.json(developers);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

// 3. പ്രോജക്റ്റ് ക്രിയേറ്റ് ചെയ്യാൻ
app.post("/api/projects/add", authMiddleware, roleMiddleware("admin"), async (req, res) => {
    try {
        const newProject = new Project(req.body);
        await newProject.save();
        res.status(201).json({ msg: "Project Created" });
    } catch (err) {
        res.status(500).json({ msg: "Error creating project" });
    }
});

// 4. പ്രോജക്റ്റ് അസൈൻ ചെയ്യാൻ
app.put("/api/projects/assign/:id", authMiddleware, roleMiddleware("admin"), async (req, res) => {
    try {
        const { devId, devName } = req.body;
        const updated = await Project.findByIdAndUpdate(
            req.params.id, 
            { assignedDevId: devId, assignedDevName: devName }, 
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ msg: "Assignment failed" });
    }
});

// 5. ക്ലയന്റുകളുടെ ലിസ്റ്റ് എടുക്കാൻ (Admin Only)
app.get("/api/clients", authMiddleware, roleMiddleware("admin"), async (req, res) => {
    try {
        const clients = await User.find({ role: "client" }, "name _id");
        res.json(clients);
    } catch (err) {
        res.status(500).json({ msg: "Server Error fetching clients" });
    }
});

// --- Client Only ---

// Change "/my-projects" to "/api/my-projects"
app.get("/api/my-projects", authMiddleware, roleMiddleware("client"), async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ msg: "User not found" });

        // Ensure 'client' in Project matches User's 'name'
        const projects = await Project.find({ client: user.name }).sort({ createdAt: -1 });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ msg: "Server Error fetching client projects" });
    }
});
// --- Shared (Admin & Developer) ---

app.get("/api/projects", authMiddleware, roleMiddleware("admin", "developer"), async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

// --- Developer Only ---

app.get("/api/my-assigned-projects", authMiddleware, roleMiddleware("developer"), async (req, res) => {
    try {
        const projects = await Project.find({ assignedDevId: req.user.id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

app.put("/api/projects/update/:id", authMiddleware, roleMiddleware("developer"), upload.single("file"), async (req, res) => {
    try {
        const { status, progressNote } = req.body;
        const updateData = { status, progressNote };
        if (req.file) {
            updateData.attachedFile = `/uploads/${req.file.filename}`;
        }
        const updated = await Project.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json({ msg: "Progress Updated Successfully", updated });
    } catch (err) {
        res.status(500).json({ msg: "Update failed", error: err.message });
    }
});

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));