import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function MarksReport() {
    const navigate = useNavigate();

    const [classesList, setClassesList] = useState([]);
    const [selectedClass, setSelectedClass] = useState("");
    const [availableDivisions, setAvailableDivisions] = useState([]);
    const [selectedDivision, setSelectedDivision] = useState("");
    const [subjectsList, setSubjectsList] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");

    const [reportData, setReportData] = useState([]);
    const [hasLoaded, setHasLoaded] = useState(false);

   useEffect(() => {
    const fetchInitialData = async () => {
        try {
            const classRes = await axios.get("http://localhost:5001/api/get-classes-with-divisions");
            setClassesList(classRes.data);

            const subjectRes = await axios.get("http://localhost:5001/api/add-subject");
            
            // Duplicate subjectNames remove cheyyunnu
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


    // 2. ക്ലാസ്സ് മാറുമ്പോൾ ഡിവിഷനുകൾ അപ്ഡേറ്റ് ചെയ്യുന്നു
    const handleClassChange = (e) => {
        const className = e.target.value;
        setSelectedClass(className);
        setSelectedDivision("");
        setReportData([]);
        setHasLoaded(false);

        const foundClass = classesList.find(c => c.className === className);
        if (foundClass && foundClass.assignedDivisions) {
            setAvailableDivisions(foundClass.assignedDivisions);
        } else {
            setAvailableDivisions([]);
        }
    };

    // 3. മാർക്കുകൾ ഫിൽട്ടർ ചെയ്ത് എടുക്കുന്നു
    const fetchMarksReport = async () => {
        if (!selectedClass || !selectedDivision || !selectedSubject) {
            alert("Please select Class, Division, and Subject");
            return;
        }

        try {
            const res = await axios.get("http://localhost:5001/api/marks/filter", {
                params: {
                    studentClass: selectedClass,
                    division: selectedDivision,
                    subjectName: selectedSubject
                }
            });
            setReportData(res.data);
            setHasLoaded(true);
        } catch (err) {
            console.error("Error fetching report:", err);
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>📊 Marks Report</h2>
                    <p style={styles.subtitle}>Select criteria to view class-wise marks details</p>
                </div>

                {/* Filter Row */}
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
                            onChange={(e) => { setSelectedDivision(e.target.value); setReportData([]); setHasLoaded(false); }} 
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
                            onChange={(e) => { setSelectedSubject(e.target.value); setReportData([]); setHasLoaded(false); }}
                            style={styles.select}
                        >
                            <option value="">Choose Subject</option>
                            {subjectsList.map(sub => (
                                <option key={sub._id} value={sub.subjectName}>{sub.subjectName}</option>
                            ))}
                        </select>
                    </div>

                    <button 
                        type="button" 
                        onClick={fetchMarksReport} 
                        disabled={!selectedClass || !selectedDivision || !selectedSubject}
                        style={styles.viewBtn}
                    >
                        View Report
                    </button>
                </div>

                {/* Report Table */}
                {hasLoaded && (
                    <div style={styles.tableContainer}>
                        <h3 style={styles.tableTitle}>
                            Report for {selectedClass} - {selectedDivision} ({selectedSubject})
                        </h3>
                        {reportData.length > 0 ? (
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.tableHeaderRow}>
                                        <th style={styles.th}>Roll No</th>
                                        <th style={styles.th}>Student Name</th>
                                        <th style={styles.th}>Marks Obtained</th>
                                        <th style={styles.th}>Max Marks</th>
                                        <th style={styles.th}>Result</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.map((data) => {
                                        const isPass = data.marksObtained >= (data.maxMarks * 0.4); // 40% pass mark
                                        return (
                                            <tr key={data._id} style={styles.tableRow}>
                                                <td style={styles.td}>{data.rollNo}</td>
                                                <td style={styles.td}>{data.studentName}</td>
                                                <td style={{...styles.td,  fontWeight: "bold" }}>{data.marksObtained}</td>
                                                <td style={styles.td}>{data.maxMarks}</td>
                                                <td style={styles.td}>
                                                    <span style={isPass ? styles.passBadge : styles.failBadge}>
                                                        {isPass ? "Pass" : "Fail"}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        ) : (
                            <p style={styles.noDataText}>No marks found for this criteria.</p>
                        )}
                    </div>
                )}

                <div style={styles.backContainer}>
                    <button onClick={() => navigate("/teacher-dashboard")} style={styles.backBtn}>
                        Back to Dashboard
                    </button>
                </div>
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
        maxWidth: "850px",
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
    viewBtn: {
        padding: "11px 24px",
        borderRadius: "10px",
        border: "none",
        background: "#4F46E5",
        color: "#FFFFFF",
        fontWeight: "600",
        cursor: "pointer",
        fontSize: "14px"
    },
    tableContainer: {
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        overflow: "hidden",
        marginBottom: "20px",
        marginTop: "20px"
    },
    tableTitle: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#1E293B",
        padding: "16px",
        margin: 0,
        background: "#F8FAFC",
        borderBottom: "1px solid #E2E8F0"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    tableHeaderRow: {
        background: "#FFFFFF",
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
        fontSize: "14px"
    },
    passBadge: {
        background: "#DCFCE7",
        color: "#15803D",
        padding: "4px 10px",
        borderRadius: "6px",
        fontWeight: "600",
        fontSize: "12px"
    },
    failBadge: {
        background: "#FEE2E2",
        color: "#B91C1C",
        padding: "4px 10px",
        borderRadius: "6px",
        fontWeight: "600",
        fontSize: "12px"
    },
    noDataText: { textAlign: "center", color: "#64748b", fontSize: "14px", padding: "20px", fontStyle: "italic", margin: 0 },
    backContainer: { marginTop: "24px", display: "flex", justifyContent: "flex-start" },
    backBtn: { padding: "10px 20px", borderRadius: "10px", border: "1px solid #cbd5e1", background: "white", color: "#475569", fontWeight: "600", cursor: "pointer", fontSize: "14px" }
};
