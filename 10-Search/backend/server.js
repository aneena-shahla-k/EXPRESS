const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

const ItemSchema = new mongoose.Schema({ name: String });
const Item = mongoose.model("Item", ItemSchema);

//API Route to get dropdown data
app.get("/api/items", async (requestAnimationFrame, res) => {
    try{
        const items = await Item.find();
        res.json(items);
    }catch (error) {
        res.status(500).json({ message: "Server Error"});
    }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));