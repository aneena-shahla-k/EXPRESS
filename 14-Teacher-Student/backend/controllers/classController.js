const ClassModel = require("../models/Class");
const DivisionModel = require("../models/Division");
const SubjectModel = require("../models/Subject");

// Add Class
exports.addClass = async (req, res) => {
    try {
        const { className, classNumeric } = req.body;
        if (!className || !classNumeric) {
            return res.status(400).json({ msg: "Please select a valid class" });
        }
        const newClass = new ClassModel({ className, classNumeric });
        await newClass.save();
        res.status(201).json({ msg: "Class Added Successfully! ✨", data: newClass });
    } catch (error) {
        res.status(500).json({ msg: "Error adding class", error: error.message });
    }
};

// Get All Classes
exports.getClasses = async (req, res) => {
    try {
        const classes = await ClassModel.find(); 
        res.json(classes);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Add Division
exports.addDivision = async (req, res) => {
    try {
        const { divisionName, classId } = req.body;
        if (!divisionName || !classId) {
            return res.status(400).json({ msg: "Please provide both division and class" });
        }
        const newDivision = new DivisionModel({ divisionName, classId });
        await newDivision.save();
        res.status(201).json({ msg: "Division Added Successfully! ✨", data: newDivision });
    } catch (error) {
        res.status(500).json({ msg: "Error adding division", error: error.message });
    }
};

// Get All Divisions
exports.getDivisions = async (req, res) => {
    try {
        const divisions = await DivisionModel.find(); 
        res.json(divisions);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Add Subject
exports.addSubject = async (req, res) => {
    try {
        const { subjectName, classId } = req.body;
        if (!subjectName || !classId) {
            return res.status(400).json({ msg: "Please provide both subject and class" });
        }
        const newSubject = new SubjectModel({ subjectName, classId });
        await newSubject.save();
        res.status(201).json({ msg: "Subject Added Successfully! ✨", data: newSubject });
    } catch (error) {
        res.status(500).json({ msg: "Error adding subject", error: error.message });
    }
};

// Get All Subjects
exports.getSubjects = async (req, res) => {
    try {
        const subjects = await SubjectModel.find(); 
        res.json(subjects);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};

// Get Classes With Divisions (For Student Registration Dropdown)
exports.getClassesWithDivisions = async (req, res) => {
    try {
        const classes = await ClassModel.find();
        const divisions = await DivisionModel.find();

        const structuredData = classes.map(cls => {
            const filteredDivs = divisions
                .filter(div => div.classId.toString() === cls._id.toString())
                .map(div => div.divisionName);

            return {
                _id: cls._id,
                className: cls.className,
                classNumeric: cls.classNumeric,
                assignedDivisions: filteredDivs
            };
        });

        res.json(structuredData);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};
