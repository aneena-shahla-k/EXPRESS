import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react"; 
export default function TotalTeachers() {
    const navigate = useNavigate();
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                // നിങ്ങളുടെ API-ൽ നിന്ന് ടീച്ചേഴ്സിന്റെ ഡാറ്റ എടുക്കുന്നു
                const res = await axios.get("http://localhost:5001/api/add-teacher");
                setTeachers(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching teachers:", err);
                setLoading(false);
            }
        };
        fetchTeachers();
    }, []);

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.container}>
                
                {/* Header Section with Back Button */}
                <div style={styles.header}>
                    <button onClick={() => navigate(-1)} style={styles.backBtn}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 style={styles.title}>Teachers Directory</h2>
                        <p style={styles.subtitle}>View and manage all registered school teachers ({teachers.length})</p>
                    </div>
                </div>

                {/* Table Section */}
                <div style={styles.tableCard}>
                    {loading ? (
                        <div style={{ textAlign: "center", padding: "40px", color: "#64748B" }}>
                            Loading teachers details...
                        </div>
                    ) : (
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.thRow}>
                                    <th style={styles.th}>Teacher Name</th>
                                    <th style={styles.th}>Email Address</th>
                                    <th style={styles.th}>Assigned Class</th>
                                    <th style={styles.th}>Subject</th>
                                </tr>
                            </thead>
                            <tbody>
                                {teachers.length > 0 ? (
                                    teachers.map((teacher) => (
                                        <tr key={teacher._id} style={styles.tr}>
                                            <td style={styles.td}>
                                                <div style={styles.teacherProfile}>
                                                    {/* ഒരു ചെറിയ പ്രൊഫൈൽ അവതാർ വട്ടത്തിൽ */}
                                                    <div style={styles.avatar}>
                                                        {teacher.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <b>{teacher.name}</b>
                                                </div>
                                            </td>
                                            <td style={styles.td}>{teacher.email}</td>
                                            <td style={styles.td}>
                                                <span style={styles.classBadge}>
                                                    {teacher.classId?.className || "Not Assigned"}
                                                </span>
                                            </td>
                                            <td style={styles.td}>
                                                <span style={styles.subjectBadge}>
                                                    {teacher.subjectId?.subjectName || "N/A"}
                                                </span>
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
                    )}
                </div>

            </div>
        </div>
    );
}

const styles = {
    pageWrapper: { minHeight: "100vh", background: "#F1F5F9", padding: "40px", fontFamily: "'Inter', sans-serif" },
    container: { maxWidth: "1000px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" },
    
    header: { display: "flex", alignItems: "center", gap: "16px" },
    backBtn: { 
        display: "flex", 
        align: "center", 
        justifyContent: "center", 
        padding: "10px", 
        borderRadius: "12px", 
        border: "1px solid #E2E8F0", 
        background: "#FFFFFF", 
        cursor: "pointer", 
        color: "#475569",
        boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
    },
    title: { fontSize: "24px", fontWeight: "750", color: "#0F172A", margin: 0 },
    subtitle: { fontSize: "14px", color: "#64748B", margin: "4px 0 0 0" },
    
    tableCard: { background: "#FFFFFF", padding: "30px", borderRadius: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", border: "1px solid #E2E8F0", overflowX: "auto" },
    table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
    thRow: { borderBottom: "2px solid #F1F5F9" },
    th: { padding: "12px 16px", color: "#64748B", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" },
    tr: { borderBottom: "1px solid #F1F5F9", transition: "background 0.2s" },
    td: { padding: "16px", color: "#334155", fontSize: "14px", verticalAlign: "middle" },
    
    teacherProfile: { display: "flex", alignItems: "center", gap: "12px" },
    avatar: { 
        width: "36px", 
        height: "36px", 
        borderRadius: "50%", 
        background: "#E0F2FE", 
        color: "#0284C7", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        fontWeight: "700", 
        fontSize: "14px" 
    },
    
    classBadge: { background: "#F1F5F9", color: "#475569", padding: "6px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "600" },
    subjectBadge: { background: "#E0F2FE", color: "#0369A1", padding: "6px 12px", borderRadius: "8px", fontSize: "13px", fontWeight: "600" }
};