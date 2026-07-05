const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { type } = require("os");

dotenv.config();
const app = express();

// --- 1. CONFIGURATION ---
// Port 5001 (Mac users-inu 5000 AirPlay karanam preshnam varathirikkan)
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Uploads folder illenkil athu create cheyyan
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer Storage - Image save cheyyunna reethi
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    // File name unique aakkan time-stamp upayogikkunnu
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// Static folder - Browser-il image kanikkan
app.use("/uploads", express.static("uploads"));

// --- 2. DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskdb")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// --- 3. DATABASE MODEL ---
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: {type: String, required: true},
  image: String, // Image path ivide save cheyyum
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);

// --- 4. API ROUTES ---

// ALL TASKS - Ella task-ukalum list cheyyan
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SINGLE TASK - Oru task matram ID upayogichu edukkan (Edit page-inu vendi)
app.get("/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE - Puthiya task add cheyyan (Image upload support)
app.post("/tasks", upload.single("image"), async (req, res) => {
  try {
    const newTask = new Task({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE - Task update cheyyan
app.put("/tasks/:id", upload.single("image"), async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.price = req.body.price || task.price;
    
    // Puthiya image upload cheythittundenkil athu update cheyyam
    if (req.file) {
      task.image = `/uploads/${req.file.filename}`;
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Task delete cheyyan
app.delete("/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Optional: Database-il ninnu delete aakumbo file system-il ninnu image delete cheyyam
    if (task.image) {
      const filePath = path.join(__dirname, task.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Task and associated image deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- 5. START SERVER ---
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});