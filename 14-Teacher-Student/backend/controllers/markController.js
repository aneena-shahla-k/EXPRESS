const MarkModel = require("../models/Mark");

exports.bulkSaveMarks = async (req, res) => {
    try {
        const { studentClass, division, subjectName, marksData } = req.body;
        if (!studentClass || !division || !subjectName || !marksData || !Array.isArray(marksData)) {
            return res.status(400).json({ msg: "Please provide all required fields" });
        }

        const studentIds = marksData.map(item => item.studentId);
        await MarkModel.deleteMany({ studentClass, division, subjectName, studentId: { $in: studentIds } });

        const marksToSave = marksData.map(item => ({
            studentId: item.studentId,
            studentName: item.studentName,
            rollNo: item.rollNo,
            studentClass,
            division,
            subjectName,
            marksObtained: Number(item.marksObtained),
            maxMarks: Number(item.maxMarks || 100)
        }));

        await MarkModel.insertMany(marksToSave);
        res.status(201).json({ msg: "All marks saved successfully! 📝✨" });
    } catch (error) {
        res.status(500).json({ msg: "Server Error", error: error.message });
    }
};

exports.filterMarks = async (req, res) => {
    try {
        const { studentClass, division, subjectName } = req.query;
        if (!studentClass || !division || !subjectName) {
            return res.status(400).json({ msg: "Please select class, division, and subject" });
        }
        const filteredMarks = await MarkModel.find({ studentClass, division, subjectName }).sort({ rollNo: 1 });
        res.json(filteredMarks);
    } catch (err) {
        res.status(500).json({ msg: "Server Error", error: err.message });
    }
};
