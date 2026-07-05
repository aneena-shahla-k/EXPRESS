import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminMarksReport() {
    const navigate = useNavigate();
    const [classesList, setClassesList] = useState([]);
    const [selectedClass, setSelectedClass] = useState("");
    const [selectedDivision, setSelectedDivision] = useState("");
    const [selectedSubject, setSelectedSubject] = useState("");
    const [subjectsList, setSubjectsList] = useState([]);
    const [marks, setMarks] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const classRes = await axios.get("http://localhost:5001/api/get-classes-with-divisions");
                setClassesList(classRes.data);

                const subRes = await axios.get("http://localhost:5001/api/add-subject");
                setSubjectsList(subRes.data);

                // ആദ്യം എല്ലാ മാർക്കുകളും ലോഡ് ചെയ്യുക
                const marksRes = await axios.get("http://localhost:5001/api/reports/student-marks");
                setMarks(marksRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const handleFilterChange = async () => {
        try {
            const res = await axios.get("http://localhost:5001/api/reports/student-marks", {
                params: {
                    studentClass: selectedClass,
                    division: selectedDivision,
                    subjectName: selectedSubject
                }
            });
            setMarks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <h2 style={styles.title}>📊 Complete Marks Report</h2>
                <p style={styles.subtitle}>Filter and analyze marks obtained by each student</p>

                <div style={styles.filterRow}>
                    <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} style={styles.select}>
                        <option value="">All Classes</option>
                        {classesList.map(c => <option key={c._id} value={c.className}>{c.className}</option>)}
                    </select>

                    <select value={selectedDivision} onChange={(e) => setSelectedDivision(e.target.value)} style={styles.select}>
                        <option value="">All Divisions</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                    </select>

                    <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} style={styles.select}>
                        <option value="">All Subjects</option>
                        {subjectsList.map(s => <option key={s._id} value={s.subjectName}>{s.subjectName}</option>)}
                    </select>

                    <button onClick={handleFilterChange} style={styles.filterBtn}>Filter</button>
                </div>

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeaderRow}>
                                <th style={styles.th}>Roll No</th>
                                <th style={styles.th}>Student Name</th>
                                <th style={styles.th}>Class & Div</th>
                                <th style={styles.th}>Subject</th>
                                <th style={styles.th}>Marks</th>
                            </tr>
                        </thead>
                        <tbody>
                            {marks.length > 0 ? (
                                marks.map(m => (
                                    <tr key={m._id} style={styles.tableRow}>
                                        <td style={styles.td}>{m.rollNo}</td>
                                        <td style={styles.td}>{m.studentName}</td>
                                        <td style={styles.td}>{m.studentClass} - {m.division}</td>
                                        <td style={styles.td}>{m.subjectName}</td>
                                        <td style={styles.td, { fontWeight: "bold" }}>{m.marksObtained} / {m.maxMarks}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" style={styles.noDataText}>No records found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <button onClick={() => navigate("/admin")} style={styles.backBtn}>Back</button>
            </div>
        </div>
    );
}

const styles = {
    pageWrapper: { minHeight: "100vh", background: "#F8FAFC", padding: "40px 20px", display: "flex", justifyContent: "center", fontFamily: "system-ui" },
    card: { background: "#FFFFFF", width: "100%", maxWidth: "850px", padding: "40px", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)", border: "1px solid #E2E8F0" },
    title: { fontSize: "24px", fontWeight: "700", color: "#0F172A", margin: "0 0 8px 0" },
    subtitle: { fontSize: "14px", color: "#64748B", marginBottom: "24px" },
    filterRow: { display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px", background: "#F8FAFC", padding: "15px", borderRadius: "12px" },
    select: { padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", flex: 1 },
    filterBtn: { padding: "8px 20px", borderRadius: "8px", border: "none", background: "#0F172A", color: "#FFF", fontWeight: "600", cursor: "pointer" },
    tableContainer: { border: "1px solid #E2E8F0", borderRadius: "12px", overflow: "hidden", marginBottom: "20px" },
    table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
    tableHeaderRow: { background: "#F8FAFC", borderBottom: "2px solid #E2E8F0" },
    th: { padding: "14px 16px", color: "#475569", fontSize: "13px", fontWeight: "600" },
    tableRow: { borderBottom: "1px solid #E2E8F0" },
    td: { padding: "14px 16px", color: "#1E293B", fontSize: "14px" },
    noDataText: { textAlign: "center", color: "#64748b", padding: "20px", fontStyle: "italic" },
    backBtn: { padding: "10px 20px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "white", cursor: "pointer" }
};
