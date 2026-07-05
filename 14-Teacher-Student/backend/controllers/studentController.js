const StudentModel = require("../models/Student");

// Add Student
exports.addStudent = async (req, res) => {
    try {
        const { firstName, lastName, studentClass, division, rollNo, addedBy } = req.body;
        
        if (!firstName || !lastName || !studentClass || !division || !rollNo) {
            return res.status(400).json({ msg: "Please provide all required fields" });
        }

        const studentPhotoPath = req.file ? `/uploads/${req.file.filename}` : null;

        const newStudent = new StudentModel({
            firstName,
            lastName,
            studentClass,
            division,
            rollNo,
            studentPhoto: studentPhotoPath,
            addedBy: addedBy || null
        });

        await newStudent.save();
        res.status(201).json({ msg: "Student Registered Successfully! ✨", data: newStudent });
    } catch (error) {
        res.status(500).json({ msg: "Error adding student", error: error.message });
    }
};

// Get All Students
exports.getStudents = async (req, res) => {
    try {
        const students = await StudentModel.find(); 
        res.json(students);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// REPORT: Students added by each teacher with filters
exports.getStudentsByTeacherReport = async (req, res) => {
    try {
        const { teacherId } = req.query;
        let query = {};
        
        if (teacherId) {
            query.addedBy = teacherId;
        }

        const students = await StudentModel.find(query).populate("addedBy", "name email");
        res.json(students);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};
