import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AddMark() {
    const navigate = useNavigate();
    
    // സെലക്ഷൻ സ്റ്റേറ്റുകൾ
    const [classesList, setClassesList] = useState([]);
    const [selectedClass, setSelectedClass] = useState("");
    const [availableDivisions, setAvailableDivisions] = useState([]);
    const [selectedDivision, setSelectedDivision] = useState("");
    const [subjectsList, setSubjectsList] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");

    // വിദ്യാർത്ഥികളുടെ വിവരങ്ങളും അവരുടെ മാർക്കും സൂക്ഷിക്കാൻ
    const [students, setStudents] = useState([]);
    const [marks, setMarks] = useState({}); // { studentId: marksObtained }

    
    useEffect(() => {
    const fetchInitialData = async () => {
        try {
            const classRes = await axios.get("http://localhost:5001/api/get-classes-with-divisions");
            setClassesList(classRes.data);

            const subjectRes = await axios.get("http://localhost:5001/api/add-subject");
            
            const uniqueSubjects = [];
            const map = new Map();
            for (const item of subjectRes.data) {
                if(!map.has(item.subjectName.toLowerCase().trim())){
                    map.set(item.subjectName.toLowerCase().trim(), true);
                    uniqueSubjects.push(item);
                }
            }
            setSubjectsList(uniqueSubjects);
        } catch (err) {
            console.error("Error fetching initial data:", err);
        }
    };
    fetchInitialData();
}, []);


    // 2. ക്ലാസ്സ് മാറുമ്പോൾ അതിനനുസരിച്ചുള്ള ഡിവിഷനുകൾ മാറ്റുന്നു
    const handleClassChange = (e) => {
        const className = e.target.value;
        setSelectedClass(className);
        setSelectedDivision("");
        setStudents([]);
        setMarks({});

        const foundClass = classesList.find(c => c.className === className);
        if (foundClass && foundClass.assignedDivisions) {
            setAvailableDivisions(foundClass.assignedDivisions);
        } else {
            setAvailableDivisions([]);
        }
    };

    // 3. ക്ലാസ്സും ഡിവിഷനും സെലക്ട് ചെയ്തുകഴിഞ്ഞാൽ ആ ഡിവിഷനിലെ കുട്ടികളെ ഫിൽട്ടർ ചെയ്ത് എടുക്കുന്നു
    const fetchStudentsForMarks = async () => {
        if (!selectedClass || !selectedDivision) {
            alert("Please select both Class and Division first");
            return;
        }

        try {
            // കുട്ടികളുടെ ലിസ്റ്റ് ബാക്കെൻഡിൽ നിന്നും എടുക്കുന്നു
            const res = await axios.get("http://localhost:5001/api/students");
            // സെലക്ട് ചെയ്ത ക്ലാസ്സിലെയും ഡിവിഷനിലെയും കുട്ടികളെ മാത്രം ഇവിടെ ഫിൽട്ടർ ചെയ്യുന്നു
            const filteredStudents = res.data.filter(
                student => student.studentClass === selectedClass && student.division === selectedDivision
            );

            setStudents(filteredStudents);
            
            // ഇൻപുട്ട് ഫീൽഡുകൾ റീസെറ്റ് ചെയ്യുന്നു
            const initialMarks = {};
            filteredStudents.forEach(s => {
                initialMarks[s._id] = "";
            });
            setMarks(initialMarks);
        } catch (err) {
            console.error("Error fetching students:", err);
        }
    };

    // 4. മാർക്ക് എന്റർ ചെയ്യുമ്പോൾ സ്റ്റേറ്റ് അപ്‌ഡേറ്റ് ചെയ്യുന്നു
    const handleMarkChange = (studentId, val) => {
        setMarks({
            ...marks,
            [studentId]: val
        });
    };

    // 5. എല്ലാ മാർക്കുകളും ഒരുമിച്ച് Bulk ആയി ബാക്കെൻഡിലേക്ക് അയക്കുന്നു
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedClass || !selectedDivision || !selectedSubject) {
            alert("Please select Class, Division, and Subject");
            return;
        }

        // സബ്മിറ്റ് ചെയ്യാനായി ഡാറ്റ തയ്യാറാക്കുന്നു
        const marksData = students.map(student => ({
            studentId: student._id,
            studentName: `${student.firstName} ${student.lastName}`,
            rollNo: student.rollNo,
            marksObtained: marks[student._id] || 0,
            maxMarks: 100 // Default max marks 100 ആയി നൽകുന്നു
        }));

        try {
            const response = await axios.post("http://localhost:5001/api/marks/bulk-save", {
                studentClass: selectedClass,
                division: selectedDivision,
                subjectName: selectedSubject,
                marksData
            });

            alert(response.data.msg);
            navigate("/teacher-dashboard"); // വിജയകരമായി കഴിഞ്ഞാൽ ഡാഷ്‌ബോർഡിലേക്ക് പോകുന്നു
        } catch (err) {
            alert(err.response?.data?.msg || "Error saving marks");
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Enter Student Marks (Bulk)</h2>
                    <p style={styles.subtitle}>Select criteria to load students and enter marks</p>
                </div>

                {/* Filters Row */}
                <div style={styles.filterRow}>
                    <div style={styles.filterGroup}>
                        <label style={styles.label}>Class</label>
                        <select value={selectedClass} onChange={handleClassChange} style={styles.select}>
                            <option value="">Choose Class</option>
                            {classesList.map(c => (
                                <option key={c._id} value={c.className}>{c.className}</option>
                            ))}
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.label}>Division</label>
                        <select 
                            value={selectedDivision} 
                            onChange={(e) => { setSelectedDivision(e.target.value); setStudents([]); }} 
                            disabled={!selectedClass}
                            style={styles.select}
                        >
                            <option value="">Choose Division</option>
                            {availableDivisions.map(div => (
                                <option key={div} value={div}>{div}</option>
                            ))}
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.label}>Subject</label>
                        <select 
                            value={selectedSubject} 
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            style={styles.select}
                        >
                            <option value="">Choose Subject</option>
                            {/* ക്ലാസ്സിന് അനുസൃതമായ വിഷയങ്ങൾ മാത്രം കാണിക്കാൻ ഫിൽട്ടർ ചെയ്യാം */}
                            {subjectsList.map(sub => (
                                <option key={sub._id} value={sub.subjectName}>{sub.subjectName}</option>
                            ))}
                        </select>
                    </div>

                    <button 
                        type="button" 
                        onClick={fetchStudentsForMarks} 
                        disabled={!selectedClass || !selectedDivision}
                        style={styles.loadBtn}
                    >
                        Load Students
                    </button>
                </div>

                {/* Students Marks Table */}
                {students.length > 0 ? (
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.tableContainer}>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.tableHeaderRow}>
                                        <th style={styles.th}>Roll No</th>
                                        <th style={styles.th}>Student Name</th>
                                        <th style={styles.th}>Marks Obtained (Max: 100)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((student) => (
                                        <tr key={student._id} style={styles.tableRow}>
                                            <td style={styles.td}>{student.rollNo}</td>
                                            <td style={styles.td}>{student.firstName} {student.lastName}</td>
                                            <td style={styles.td}>
                                                <input 
                                                    type="number" 
                                                    min="0"
                                                    max="100"
                                                    value={marks[student._id] || ""}
                                                    onChange={(e) => handleMarkChange(student._id, e.target.value)}
                                                    placeholder="Enter mark"
                                                    required
                                                    style={styles.markInput}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div style={styles.buttonContainer}>
                            <button 
                                type="button" 
                                onClick={() => navigate("/teacher-dashboard")} 
                                style={styles.cancelBtn}
                            >
                                Cancel
                            </button>
                            <button type="submit" style={styles.submitBtn}>
                                Save All Marks ✨
                            </button>
                        </div>
                    </form>
                ) : (
                    selectedClass && selectedDivision && (
                        <p style={styles.noDataText}>No students found. Click "Load Students" or check student registration.</p>
                    )
                )}
            </div>
        </div>
    );
}

const styles = {
    pageWrapper: {
        minHeight: "100vh",
        background: "#F8FAFC",
        padding: "40px 20px",
        display: "flex",
        justifyContent: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    card: {
        background: "#FFFFFF",
        width: "100%",
        maxWidth: "800px",
        padding: "40px",
        borderRadius: "24px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
        border: "1px solid #E2E8F0"
    },
    header: { marginBottom: "32px" },
    title: { fontSize: "24px", fontWeight: "700", color: "#0F172A", margin: "0 0 8px 0" },
    subtitle: { fontSize: "14px", color: "#64748B", margin: 0 },
    filterRow: {
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
        alignItems: "flex-end",
        marginBottom: "30px",
        padding: "20px",
        background: "#F8FAFC",
        borderRadius: "16px",
        border: "1px solid #E2E8F0"
    },
    filterGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        flex: "1 1 180px"
    },
    label: { fontSize: "13px", fontWeight: "600", color: "#475569" },
    select: {
        padding: "10px 14px",
        borderRadius: "10px",
        border: "1px solid #cbd5e1",
        backgroundColor: "#ffffff",
        fontSize: "14px",
        outline: "none"
    },
    loadBtn: {
        padding: "11px 20px",
        borderRadius: "10px",
        border: "none",
        background: "#0F172A",
        color: "#FFFFFF",
        fontWeight: "600",
        cursor: "pointer",
        fontSize: "14px"
    },
    form: { display: "flex", flexDirection: "column", gap: "20px" },
    tableContainer: {
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        overflow: "hidden",
        marginBottom: "20px"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    tableHeaderRow: {
        background: "#F8FAFC",
        borderBottom: "2px solid #E2E8F0"
    },
    th: {
        padding: "14px 16px",
        color: "#475569",
        fontSize: "13px",
        fontWeight: "600"
    },
    tableRow: {
        borderBottom: "1px solid #E2E8F0"
    },
    td: {
        padding: "14px 16px",
        color: "#1E293B",
        fontSize: "14px",
        verticalAlign: "middle"
    },
    markInput: {
        padding: "8px 12px",
        borderRadius: "8px",
        border: "1px solid #cbd5e1",
        width: "120px",
        outline: "none",
        fontSize: "14px"
    },
    buttonContainer: { display: "flex", gap: "12px", justifyContent: "flex-end" },
    cancelBtn: { padding: "12px 24px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "transparent", color: "#64748B", fontWeight: "600", cursor: "pointer" },
    submitBtn: { padding: "12px 30px", borderRadius: "10px", border: "none", background: "#4F46E5", color: "#FFFFFF", fontWeight: "600", cursor: "pointer" },
    noDataText: { textAlign: "center", color: "#64748b", fontSize: "14px", marginTop: "20px", fontStyle: "italic" }
};
