import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Report() {
    const navigate = useNavigate();
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get("http://localhost:5001/api/reports", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setReportData(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
                if (error.response && error.response.status === 401) {
                    alert("Session expired. Please login again.");
                    navigate("/");
                }
                setLoading(false);
            }
        };
        fetchData();
    }, [navigate]);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button onClick={() => navigate("/admin")} style={styles.backBtn}>← Back</button>
                <h2 style={styles.title}>Live Project Report</h2>
            </div>

            <div style={styles.tableContainer}>
                {loading ? (
                    <p style={styles.statusText}>Loading reports...</p>
                ) : reportData.length > 0 ? (
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Developer</th>
                                <th style={styles.th}>Project Name</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Dev Note</th>
                                <th style={styles.th}>File</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportData.map((item) => (
                                <tr key={item._id} style={styles.tr}>
                                    <td style={styles.td}>
                                        <div style={styles.devName}>{item.assignedDevName || "Not Assigned"}</div>
                                    </td>
                                    <td style={styles.td}><strong>{item.title}</strong></td>
                                    <td style={styles.td}>
                                        <span style={getStatusStyle(item.status)}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        <div style={styles.noteText}>
                                            {item.progressNote || <span style={styles.empty}>No notes</span>}
                                        </div>
                                    </td>
                                    <td style={styles.td}>
                                        {item.attachedFile ? (
                                            <a 
                                                href={`http://localhost:5001${item.attachedFile}`} 
                                                target="_blank" 
                                                rel="noreferrer"
                                                style={styles.fileLink}
                                            >
                                                <img 
                                                    src={`http://localhost:5001${item.attachedFile}`} 
                                                    alt="Deliverable" 
                                                    style={styles.imgPreview} 
                                                    onError={(e) => { e.target.style.display = 'none'; }}
                                                />
                                                <span>View Attachment</span>
                                            </a>
                                        ) : (
                                            <span style={styles.empty}>None</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p style={styles.statusText}>No projects found in the database.</p>
                )}
            </div>
        </div>
    );
}

const getStatusStyle = (status) => ({
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "bold",
    textTransform: "uppercase",
    background: status === "Completed" ? "#dcfce7" : status === "In Progress" ? "#fef9c3" : "#fee2e2",
    color: status === "Completed" ? "#166534" : status === "In Progress" ? "#854d0e" : "#991b1b",
});

const styles = {
    container: { padding: "40px", background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter', sans-serif" },
    header: { display: "flex", alignItems: "center", gap: "20px", marginBottom: "30px" },
    backBtn: { padding: "10px 20px", background: "#0f172a", color: "white", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "500" },
    title: { fontSize: "26px", fontWeight: "700", color: "#1e293b", letterSpacing: "-0.5px" },
    tableContainer: { background: "white", padding: "10px", borderRadius: "16px", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", overflow: "hidden" },
    table: { width: "100%", borderCollapse: "collapse" },
    th: { textAlign: "left", padding: "18px 15px", borderBottom: "2px solid #f1f5f9", color: "#64748b", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px" },
    td: { padding: "18px 15px", borderBottom: "1px solid #f1f5f9", color: "#334155", verticalAlign: "middle" },
    tr: { transition: "0.2s", ":hover": { background: "#f8fafc" } },
    devName: { fontWeight: "600", color: "#0f172a" },
    noteText: { maxWidth: "250px", fontSize: "14px", color: "#475569", lineHeight: "1.5" },
    imgPreview: { width: "45px", height: "45px", borderRadius: "8px", objectFit: "cover", border: "1px solid #e2e8f0", marginBottom: "4px", display: "block" },
    fileLink: { textDecoration: "none", color: "#2563eb", fontSize: "12px", fontWeight: "600", display: "flex", flexDirection: "column", alignItems: "flex-start" },
    statusText: { textAlign: "center", padding: "40px", color: "#64748b" },
    empty: { color: "#cbd5e1", fontSize: "13px", fontStyle: "italic" }
};

export default Report;