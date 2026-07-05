import dotenv from 'dotenv' ;
import express from 'express';
import mongoose from 'mongoose';

const app = express();
dotenv.config();

const PORT=process.env.PORT || 7000;
const MONGOURL=process.env.MONGO_URL;

mongoose.connect(MONGOURL).then(()=>{
    console.log("Database is connected successfully")
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((error) => console.log(error));

const userSchema = new mongoose.Schema({
    name:String,
    age:Number
});

const userModel =mongoose.model("user",userSchema)

app.get("/getUser", async(req, res) => {
    const userData = await userModel.find();
    res.json(userData);
});

