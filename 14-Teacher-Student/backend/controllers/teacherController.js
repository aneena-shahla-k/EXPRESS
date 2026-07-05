const bcrypt = require("bcryptjs");
const TeacherModel = require("../models/Teacher");

// Add Teacher
exports.addTeacher = async (req, res) => {
    try {
        const { name, email, password, classId, subjectId } = req.body;
        if (!name || !email || !password || !classId || !subjectId){
            return res.status(400).json({ msg: "Please provide all the columns"});
        }
        const existingTeacher = await TeacherModel.findOne({ email });
        if (existingTeacher) {
            return res.status(400).json({ msg: "Teacher with this email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newTeacher = new TeacherModel({
            name,
            email,
            password: hashedPassword,
            classId,
            subjectId
        });

        await newTeacher.save();
        res.status(201).json({ msg: "Teacher Registered Successfully! 🎓", data: newTeacher });
    } catch (error) {
        res.status(500).json({ msg: "Error adding teacher", error: error.message });
    }
};

// Get All Teachers (With Populated Class and Subject)
exports.getTeachers = async (req, res) => {
    try {
        const teachers = await TeacherModel.find()
            .populate("classId")
            .populate("subjectId");
        res.json(teachers);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};
