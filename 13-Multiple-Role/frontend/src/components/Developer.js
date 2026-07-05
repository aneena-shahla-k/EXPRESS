import React, { useState, useEffect } from "react";
import axios from "axios";

// Standard Feather-like icons using SVG
const FolderIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
);

function Developer() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await axios.get("http://localhost:5001/api/my-assigned-projects", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setProjects(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Fetch error:", err);
                setLoading(false);
            }
        };
        if (token) fetchProjects();
    }, [token]);

    const updateProgress = async (id, status, note, file) => {
        const formData = new FormData();
        formData.append("status", status);
        formData.append("progressNote", note);
        if (file) formData.append("file", file);

        try {
            await axios.put(`http://localhost:5001/api/projects/update/${id}`, formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data" 
                }
            });
            alert("Updated Successfully! ✨");
        } catch (err) {
            alert("Update Failed");
        }
    };

    return (
        <div style={styles.dashboardContainer}>
            {/* Sidebar */}
            <aside style={styles.sidebar}>
                <div style={styles.sidebarBrand}>
                    <div style={styles.logoDot}></div>
                    <span style={styles.brandText}>DevFlow</span>
                </div>
                <nav style={styles.nav}>
                    <div style={styles.navItemActive}><FolderIcon /> Projects</div>
                </nav>
                <div style={styles.sidebarFooter}>
                    <button onClick={() => { localStorage.clear(); window.location.href="/"; }} style={styles.logoutBtn}>
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={styles.mainContent}>
                <header style={styles.topHeader}>
                    <div>
                        <h1 style={styles.greeting}>Welcome back, Dev</h1>
                        <p style={styles.dateText}>{new Date().toDateString()}</p>
                    </div>
                </header>

                <section style={styles.section}>
                    <div style={styles.sectionHeader}>
                        <h2 style={styles.sectionTitle}>Assigned Projects</h2>
                        <span style={styles.badge}>{projects.length} Total</span>
                    </div>

                    <div style={styles.projectGrid}>
                        {loading ? (
                            <div style={styles.skeletonLoader}>Gathering project data...</div>
                        ) : projects.length > 0 ? (
                            projects.map(p => (
                                <ProjectCard key={p._id} project={p} onUpdate={updateProgress} />
                            ))
                        ) : (
                            <div style={styles.emptyContainer}>
                                <p>No active assignments found.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}

const ProjectCard = ({ project, onUpdate }) => {
    const [status, setStatus] = useState(project.status);
    const [note, setNote] = useState(project.progressNote || "");
    const [file, setFile] = useState(null);

    return (
        <div style={styles.glassCard}>
            <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>{project.title}</h3>
                <div style={styles.statusChip(status)}>{status}</div>
            </div>
            <p style={styles.cardDesc}>{project.description}</p>
            
            <div style={styles.cardDivider} />

            <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>Progress Update</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} style={styles.modernSelect}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
            </div>

            <div style={styles.inputGroup}>
                <textarea 
                    value={note} 
                    onChange={(e) => setNote(e.target.value)} 
                    placeholder="Describe your progress..." 
                    style={styles.modernTextarea} 
                />
            </div>

            <div style={styles.fileUploadArea}>
                <input type="file" onChange={(e) => setFile(e.target.files[0])} style={styles.hiddenFile} id={`file-${project._id}`} />
                <label htmlFor={`file-${project._id}`} style={styles.fileLabel}>
                    {file ? file.name : "Attach Deliverables"}
                </label>
            </div>

            <button onClick={() => onUpdate(project._id, status, note, file)} style={styles.primaryBtn}>
                Update Project
            </button>
        </div>
    );
};

const styles = {
    dashboardContainer: {
        display: "flex",
        minHeight: "100vh",
        background: "#F8F9FB",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        color: "#1A1D21"
    },
    sidebar: {
        width: "260px",
        background: "#FFFFFF",
        borderRight: "1px solid #E2E8F0",
        display: "flex",
        flexDirection: "column",
        padding: "32px 24px",
        position: "fixed",
        height: "100vh"
    },
    sidebarBrand: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "48px" },
    logoDot: { width: "14px", height: "14px", background: "#000", borderRadius: "4px" },
    brandText: { fontSize: "20px", fontWeight: "700", letterSpacing: "-0.5px" },
    nav: { flex: 1 },
    navItemActive: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 16px",
        background: "#F1F5F9",
        borderRadius: "12px",
        fontWeight: "600",
        color: "#000",
        cursor: "pointer"
    },
    sidebarFooter: { marginTop: "auto" },
    logoutBtn: {
        width: "100%",
        padding: "12px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "transparent",
        fontWeight: "500",
        cursor: "pointer",
        transition: "all 0.2s"
    },
    mainContent: { marginLeft: "260px", flex: 1, padding: "48px 60px" },
    topHeader: { marginBottom: "40px" },
    greeting: { fontSize: "28px", fontWeight: "700", marginBottom: "4px", letterSpacing: "-0.5px" },
    dateText: { color: "#64748B", fontSize: "14px" },
    sectionHeader: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" },
    sectionTitle: { fontSize: "18px", fontWeight: "600" },
    badge: { background: "#E2E8F0", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "500" },
    projectGrid: { 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", 
        gap: "24px" 
    },
    glassCard: {
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: "24px",
        padding: "32px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
        transition: "transform 0.2s, box-shadow 0.2s",
        ":hover": { transform: "translateY(-4px)" }
    },
    cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" },
    cardTitle: { fontSize: "20px", fontWeight: "600", margin: 0, letterSpacing: "-0.3px" },
    statusChip: (status) => ({
        fontSize: "11px",
        fontWeight: "700",
        textTransform: "uppercase",
        padding: "4px 10px",
        borderRadius: "8px",
        letterSpacing: "0.5px",
        background: status === "Completed" ? "#ECFDF5" : status === "In Progress" ? "#EFF6FF" : "#F8FAFC",
        color: status === "Completed" ? "#059669" : status === "In Progress" ? "#2563EB" : "#64748B",
        border: `1px solid ${status === "Completed" ? "#A7F3D0" : status === "In Progress" ? "#BFDBFE" : "#E2E8F0"}`
    }),
    cardDesc: { color: "#475569", fontSize: "15px", lineHeight: "1.6", marginBottom: "24px" },
    cardDivider: { height: "1px", background: "#F1F5F9", margin: "0 -32px 24px -32px" },
    inputGroup: { marginBottom: "16px" },
    inputLabel: { display: "block", fontSize: "13px", fontWeight: "600", color: "#94A3B8", marginBottom: "8px" },
    modernSelect: {
        width: "100%",
        padding: "12px 16px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        fontSize: "14px",
        outline: "none"
    },
    modernTextarea: {
        width: "100%",
        padding: "16px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        fontSize: "14px",
        minHeight: "100px",
        outline: "none",
        resize: "none"
    },
    fileUploadArea: { marginBottom: "24px" },
    hiddenFile: { display: "none" },
    fileLabel: {
        display: "block",
        padding: "12px",
        border: "2px dashed #E2E8F0",
        borderRadius: "12px",
        textAlign: "center",
        fontSize: "13px",
        color: "#64748B",
        cursor: "pointer"
    },
    primaryBtn: {
        width: "100%",
        padding: "14px",
        background: "#1A1D21",
        color: "#FFF",
        border: "none",
        borderRadius: "12px",
        fontWeight: "600",
        fontSize: "15px",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    }
};

export default Developer;