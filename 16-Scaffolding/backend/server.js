const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/mern_crud_scaffolding")
.then(() => console.log("Mongodb connected"));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/posts", require("./routes/postRoutes"));

app.listen(5001, () => console.log("Server running on port 5001"));