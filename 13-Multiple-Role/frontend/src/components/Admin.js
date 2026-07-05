import React from "react";
import { Link } from "react-router-dom";

function Admin() {
    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return (
        <div style={styles.dashboardContainer}>
            {/* Sidebar Section */}
            <div style={styles.sidebar}>
                <h3 style={styles.sidebarTitle}>Admin Hub</h3>
                <nav style={styles.navLinks}>
                    <Link title="Dashboard" to="/admin" style={styles.activeLink}>Overview</Link>
                    <Link to="/create-project" style={styles.link}>Projects</Link>
                    <Link to="/assign-project" style={styles.link}>Assignments</Link>
                    <Link to="#" style={styles.link}>Manage Users</Link>
                </nav>
                <button onClick={logout} style={styles.logoutBtn}>
                    Sign Out
                </button>
            </div>

            {/* Main Content Section */}
            <div style={styles.mainContent}>
                <header style={styles.header}>
                    <h2>Welcome Back, Administrator</h2>
                    <p>Manage your projects and team from here.</p>
                </header>

                <div style={styles.statsGrid}>
                    <Link to="/create-project" style={styles.card}>
                        <div style={styles.cardIcon}>➕</div>
                        <h3>Create Project</h3>
                        <p>Launch a new development project</p>
                    </Link>

                    <Link to="/assign-project" style={styles.card}>
                        <div style={styles.cardIcon}>👥</div>
                        <h3>Assign Project</h3>
                        <p>Connect developers with projects</p>
                    </Link>

                    <Link to="/reports" style={styles.card}>
                        <div style={styles.cardIcon}>📊</div>
                        <h3>Reports</h3>
                        <p>Check project completion stats</p>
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
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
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
        transition: "transform 0.3s, box-shadow 0.3s",
        border: "1px solid #e2e8f0",
    },
    cardIcon: {
        fontSize: "40px",
        marginBottom: "15px",
    },
};

export default Admin;