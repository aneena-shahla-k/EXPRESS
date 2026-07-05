import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddTeacher() {
    const navigate = useNavigate();
    
    const [classes, setClasses] = useState([]);
    const [allSubjects, setAllSubjects] = useState([]);
    const [filteredSubjects, setFilteredSubjects] = useState([]); // സെലക്ട് ചെയ്ത ക്ലാസിലെ സബ്ജക്റ്റുകൾ മാത്രം
    const [teachers, setTeachers] = useState([]);
    // const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        classId: "",
        subjectId: ""
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const classRes = await axios.get("http://localhost:5001/api/add-class");
                setClasses(classRes.data);

                const subjectRes = await axios.get("http://localhost:5001/api/add-subject");
                setAllSubjects(subjectRes.data);

                const teacherRes = await axios.get("http://localhost:5001/api/add-teacher");
                setTeachers(teacherRes.data);
            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // ക്ലാസ്സ് മാറുമ്പോൾ സബ്ജക്റ്റുകൾ ഫിൽട്ടർ ചെയ്യുക
        if (name === "classId") {
            const filtered = allSubjects.filter(sub => sub.classId?._id === value || sub.classId === value);
            setFilteredSubjects(filtered);
            setFormData(prev => ({ ...prev, classId: value, subjectId: "" })); // Reset subject selection
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5001/api/add-teacher/add", formData);
            if (res.status === 201) {
                alert("Teacher Registered Successfully! 🎓");
                // Form reset
                setFormData({ name: "", email: "", password: "", classId: "", subjectId: "" });
                setFilteredSubjects([]);
                
                // Refresh list
                const updatedTeachers = await axios.get("http://localhost:5001/api/add-teacher");
                setTeachers(updatedTeachers.data);
            }
        } catch (err) {
            alert(err.response?.data?.msg || "Error registering teacher");
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.container}>
                {/* Form Card */}
                <div style={styles.card}>
                    <h2 style={styles.title}>Register New Teacher</h2>
                    <p style={styles.subtitle}>Provide credentials & assign class/subject</p>
                    
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Teacher Name</label>
                            <input type="text" name="name" placeholder="Full Name" style={styles.input} onChange={handleChange} value={formData.name} required />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email (Username for Login)</label>
                            <input type="email" name="email" placeholder="email@school.com" style={styles.input} onChange={handleChange} value={formData.email} required />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Password</label>
                            <input type="password" name="password" placeholder="Create Password" style={styles.input} onChange={handleChange} value={formData.password} required />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Assign Class</label>
                            <select name="classId" style={styles.select} onChange={handleChange} value={formData.classId} required>
                                <option value="">Choose a class...</option>
                                {classes.map((cls) => (
                                    <option key={cls._id} value={cls._id}>{cls.className}</option>
                                ))}
                            </select>
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Assign Subject</label>
                            <select name="subjectId" style={styles.select} onChange={handleChange} value={formData.subjectId} disabled={!formData.classId} required>
                                <option value="">Choose a subject...</option>
                                {filteredSubjects.map((sub) => (
                                    <option key={sub._id} value={sub._id}>{sub.subjectName}</option>
                                ))}
                            </select>
                        </div>

                        <div style={styles.buttonContainer}>
                            <button type="button" onClick={() => navigate("/admin")} style={styles.cancelBtn}>Cancel</button>
                            <button type="submit" style={styles.submitBtn}>Register Teacher</button>
                        </div>
                    </form>
                </div>

                {/* Table Section */}
                <div style={styles.tableCard}>
                    <h3 style={styles.tableTitle}>Registered Teachers</h3>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thRow}>
                                <th style={styles.th}>Name</th>
                                <th style={styles.th}>Email</th>
                                <th style={styles.th}>Assigned Class</th>
                                <th style={styles.th}>Subject</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teachers.length > 0 ? (
                                teachers.map((teacher) => (
                                    <tr key={teacher._id} style={styles.tr}>
                                        <td style={styles.td}><b>{teacher.name}</b></td>
                                        <td style={styles.td}>{teacher.email}</td>
                                        <td style={styles.td}>{teacher.classId?.className || "N/A"}</td>
                                        <td style={styles.td}>
                                            <span style={styles.subjectBadge}>{teacher.subjectId?.subjectName || "N/A"}</span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" style={{...styles.td, textAlign: "center", color: "#94a3b8"}}>
                                        No teachers registered yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

const styles = {
    pageWrapper: { minHeight: "100vh", background: "#F1F5F9", padding: "40px", fontFamily: "'Inter', sans-serif" },
    container: { display: "flex", flexDirection: "column", gap: "30px", maxWidth: "900px", margin: "0 auto" },
    card: { background: "#FFFFFF", padding: "40px", borderRadius: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", border: "1px solid #E2E8F0" },
    title: { fontSize: "24px", fontWeight: "750", color: "#0F172A", margin: "0 0 8px 0" },
    subtitle: { fontSize: "14px", color: "#64748B", margin: "0 0 25px 0" },
    form: { display: "flex", flexDirection: "column", gap: "20px" },
    inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
    label: { fontSize: "13px", fontWeight: "600", color: "#475569" },
    input: { padding: "12px 16px", borderRadius: "10px", border: "1px solid #E2E8F0", outline: "none", fontSize: "14px" },
    select: { padding: "12px 16px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "white", outline: "none", fontSize: "14px" },
    buttonContainer: { display: "flex", gap: "12px", marginTop: "10px" },
    cancelBtn: { flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "transparent", color: "#64748B", fontWeight: "600", cursor: "pointer" },
    submitBtn: { flex: 2, padding: "12px", borderRadius: "10px", border: "none", background: "#0F172A", color: "#FFFFFF", fontWeight: "600", cursor: "pointer" },
    
    tableCard: { background: "#FFFFFF", padding: "30px", borderRadius: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", border: "1px solid #E2E8F0" },
    tableTitle: { fontSize: "18px", fontWeight: "700", color: "#0F172A", marginBottom: "20px" },
    table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
    thRow: { borderBottom: "2px solid #F1F5F9" },
    th: { padding: "12px 16px", color: "#64748B", fontSize: "13px", fontWeight: "600" },
    tr: { borderBottom: "1px solid #F1F5F9" },
    td: { padding: "16px", color: "#334155", fontSize: "14px" },
    subjectBadge: { background: "#EEF2F6", color: "#475569", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }
};