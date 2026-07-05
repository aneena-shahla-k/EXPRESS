import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function TeacherStudentsReport() {
    const navigate = useNavigate();
    const [teachersList, setTeachersList] = useState([]);
    const [selectedTeacher, setSelectedTeacher] = useState("");
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // എല്ലാ ടീച്ചർമാരെയും എടുക്കുന്നു
                const teacherRes = await axios.get("http://localhost:5001/api/add-teacher");
                setTeachersList(teacherRes.data);
                
                // ആദ്യം എല്ലാ കുട്ടികളെയും ലോഡ് ചെയ്യുന്നു
                const studentRes = await axios.get("http://localhost:5001/api/reports/students-by-teacher");
                setStudents(studentRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const handleTeacherChange = async (e) => {
        const teacherId = e.target.value;
        setSelectedTeacher(teacherId);
        try {
            const res = await axios.get(`http://localhost:5001/api/reports/students-by-teacher?teacherId=${teacherId}`);
            setStudents(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <h2 style={styles.title}>👥 Students Added by Teachers</h2>
                <p style={styles.subtitle}>Filter and view students registered by each teacher</p>

                <div style={styles.filterRow}>
                    <label style={styles.label}>Select Teacher: </label>
                    <select value={selectedTeacher} onChange={handleTeacherChange} style={styles.select}>
                        <option value="">All Teachers</option>
                        {teachersList.map(t => (
                            <option key={t._id} value={t._id}>{t.name} ({t.email})</option>
                        ))}
                    </select>
                </div>

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeaderRow}>
                                <th style={styles.th}>Roll No</th>
                                <th style={styles.th}>Student Name</th>
                                <th style={styles.th}>Class & Division</th>
                                <th style={styles.th}>Added By (Teacher)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.length > 0 ? (
                                students.map(s => (
                                    <tr key={s._id} style={styles.tableRow}>
                                        <td style={styles.td}>{s.rollNo}</td>
                                        <td style={styles.td}>{s.firstName} {s.lastName}</td>
                                        <td style={styles.td}>{s.studentClass} - {s.division}</td>
                                        <td style={styles.td}>{s.addedBy ? s.addedBy.name : "N/A"}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" style={styles.noDataText}>No students found for this filter.</td>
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
    card: { background: "#FFFFFF", width: "100%", maxWidth: "800px", padding: "40px", borderRadius: "24px", boxShadow: "0 10px 25px rgba(0,0,0,0.03)", border: "1px solid #E2E8F0" },
    title: { fontSize: "24px", fontWeight: "700", color: "#0F172A", margin: "0 0 8px 0" },
    subtitle: { fontSize: "14px", color: "#64748B", marginBottom: "24px" },
    filterRow: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", background: "#F8FAFC", padding: "15px", borderRadius: "12px" },
    label: { fontSize: "14px", fontWeight: "600", color: "#475569" },
    select: { padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", outline: "none", minWidth: "200px" },
    tableContainer: { border: "1px solid #E2E8F0", borderRadius: "12px", overflow: "hidden", marginBottom: "20px" },
    table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
    tableHeaderRow: { background: "#F8FAFC", borderBottom: "2px solid #E2E8F0" },
    th: { padding: "14px 16px", color: "#475569", fontSize: "13px", fontWeight: "600" },
    tableRow: { borderBottom: "1px solid #E2E8F0" },
    td: { padding: "14px 16px", color: "#1E293B", fontSize: "14px" },
    noDataText: { textAlign: "center", color: "#64748b", padding: "20px", fontStyle: "italic" },
    backBtn: { padding: "10px 20px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "white", cursor: "pointer" }
};
