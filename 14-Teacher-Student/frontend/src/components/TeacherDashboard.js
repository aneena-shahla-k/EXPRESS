import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function TeacherDashboard() {
    const [totalStudents, setTotalStudents] = useState(0);
    // const [classList, setClassList] = useState([]);

   useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // തിരുത്തിയ URL: ബാക്കെൻഡിൽ നിന്നും കുട്ടികളുടെ ഡാറ്റ എടുക്കുന്നു
                const studentRes = await axios.get("http://localhost:5001/api/students");
                setTotalStudents(studentRes.data.length);
            } catch (err) {
                console.error("Error fetching dashboard data:", err);
            }
        };

        fetchDashboardData();
    }, []);

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return (
        <div style={styles.dashboardContainer}>
            {/* Sidebar Section */}
            <div style={styles.sidebar}>
                <h3 style={styles.sidebarTitle}>Teacher Hub</h3>
                <nav style={styles.navLinks}>
                    <Link title="Dashboard" to="/admin" style={styles.activeLink}>Overview</Link>
                    <Link to="/add-student" style={styles.link}>Add Student</Link>
                    <Link to="/add-mark" style={styles.link}>Add Mark</Link>
                </nav>
                <button onClick={logout} style={styles.logoutBtn}>
                    Sign Out
                </button>
            </div>

            {/* Main Content Section */}
            <div style={styles.mainContent}>
                <header style={styles.header}>
                    <h2>Welcome Back</h2>
                </header>

                <div style={styles.statsGrid}>
                    
                    <div style={styles.card}>
                        <div style={styles.cardIcon}>👥</div>
                        <h3>Total Students</h3>
                        <h1 style={styles.statsCount}>{totalStudents}</h1>
                    </div>
               
                    <Link to="/marks-report" style={styles.card}>
                        <div style={styles.cardIcon}>📊</div>
                        <h3>Marks Report</h3>
                    </Link>

                    
                </div>

            </div>
        </div>
    );
}

const styles = {
    dashboardContainer: {
        display: "flex",
        height: "100vh",
        background: "#f0f2f5",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    sidebar: {
        width: "260px",
        background: "#1e293b",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "30px 20px",
        boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
    },
    sidebarTitle: {
        fontSize: "24px",
        fontWeight: "bold",
        marginBottom: "40px",
        textAlign: "center",
        color: "#38bdf8",
    },
    navLinks: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        flexGrow: 1,
    },
    link: {
        color: "#cbd5e1",
        textDecoration: "none",
        padding: "12px 15px",
        borderRadius: "8px",
        transition: "0.3s",
    },
    activeLink: {
        background: "#334155",
        color: "#fff",
        textDecoration: "none",
        padding: "12px 15px",
        borderRadius: "8px",
    },
    logoutBtn: {
        background: "#ef4444",
        color: "white",
        border: "none",
        padding: "12px",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s",
    },
    mainContent: {
        flexGrow: 1,
        padding: "40px",
        overflowY: "auto",
    },
    header: {
        marginBottom: "40px",
    },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "25px",
    },
    card: {
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        textDecoration: "none",
        color: "#333",
        textAlign: "center",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        border: "1px solid #e2e8f0",
    },
    cardIcon: {
        fontSize: "40px",
        marginBottom: "15px",
    },
    statsCount: {
        fontSize: "36px",
        fontWeight: "700",
        color: "#38bdf8",
        margin: "10px 0 0 0"
    },
    tableSection: {
        marginTop: "30px",
        background: "white",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
        border: "1px solid #e2e8f0"
    },
    sectionTitle: {
        fontSize: "18px",
        fontWeight: "700",
        color: "#0F172A",
        marginBottom: "20px"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    tableHeaderRow: {
        borderBottom: "2px solid #f1f5f9"
    },
    th: {
        padding: "12px 16px",
        color: "#64748B",
        fontSize: "13px",
        fontWeight: "600"
    },
    tableRow: {
        borderBottom: "1px solid #f1f5f9"
    },
    td: {
        padding: "16px",
        color: "#334155",
        fontSize: "14px"
    },
    badge: {
        background: "#e0f2fe",
        color: "#0369a1",
        padding: "4px 10px",
        borderRadius: "6px",
        fontWeight: "600",
        fontSize: "12px",
        display: "inline-block"
    }
};

export default TeacherDashboard;
