import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Admin() {
    // Current Active Tab inside Main Content: 'overview', 'teacher-report', or 'marks-report'
    const [activeTab, setActiveTab] = useState("overview");

    // Base Metadata
    const [totalClasses, setTotalClasses] = useState(0);
    const [totalTeachers, setTotalTeachers] = useState(0);
    const [classList, setClassList] = useState([]);
    const [divisionList, setDivisionList] = useState([]);
    const [subjectList, setSubjectList] = useState([]);
    const [teachers, setTeachers] = useState([]);

    // Data lists for the two reports
    const [addedStudentsList, setAddedStudentsList] = useState([]);
    const [studentMarksList, setStudentMarksList] = useState([]);

    // Filters for: "Students Added by Teachers" Report
    const [teacherFilter, setTeacherFilter] = useState("");
    const [classFilterForTeacher, setClassFilterForTeacher] = useState("");

    // Filters for: "Student Marks" Report
    const [classFilterForMarks, setClassFilterForMarks] = useState("");
    const [divisionFilterForMarks, setDivisionFilterForMarks] = useState("");
    const [subjectFilter, setSubjectFilter] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // 1. Fetch Classes Count
                const classRes = await axios.get("http://localhost:5001/api/add-class");
                setClassList(classRes.data);
                setTotalClasses(classRes.data.length);

                // 2. Fetch Divisions Count
                const divRes = await axios.get("http://localhost:5001/api/add-division");
                setDivisionList(divRes.data);

                // 3. Fetch Subjects
                const subRes = await axios.get("http://localhost:5001/api/add-subject");
                setSubjectList(subRes.data);

                // 4. Fetch Teachers
                const teacherRes = await axios.get("http://localhost:5001/api/add-teacher");
                setTeachers(teacherRes.data);
                setTotalTeachers(teacherRes.data.length);

                // 5. Fetch Students Activity Data using your specific report API endpoint
                const studentsRes = await axios.get("http://localhost:5001/api/reports/students-by-teacher");
                setAddedStudentsList(studentsRes.data);

                // 6. Fetch Marks Data using your specific report API endpoint
                const marksRes = await axios.get("http://localhost:5001/api/reports/student-marks");
                setStudentMarksList(marksRes.data);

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

    // --- Backend Schema അനുസരിച്ച് ഫിൽട്ടറുകൾ ക്രമീകരിച്ചത് ---

    // 1. Filter students added by teachers
    const filteredAddedStudents = addedStudentsList.filter(student => {
        // addedBy എന്ന ഒബ്ജക്റ്റിലെ _id അല്ലെങ്കിൽ ഐഡി സ്ട്രിംഗ് എടുക്കുക
        const teacherId = student.addedBy?._id || student.addedBy || "";
        const studentClass = student.studentClass || "";

        const teacherMatch = teacherFilter === "" || String(teacherId) === String(teacherFilter);
        const classMatch = classFilterForTeacher === "" || String(studentClass) === String(classFilterForTeacher);
        
        return teacherMatch && classMatch;
    });

    // 2. Filter marks list
    const filteredMarks = studentMarksList.filter(record => {
        const studentClass = record.studentClass || "";
        const division = record.division || "";
        const subjectName = record.subjectName || "";

        const classMatch = classFilterForMarks === "" || String(studentClass) === String(classFilterForMarks);
        const divisionMatch = divisionFilterForMarks === "" || String(division) === String(divisionFilterForMarks);
        const subjectMatch = subjectFilter === "" || String(subjectName) === String(subjectFilter);
        
        return classMatch && divisionMatch && subjectMatch;
    });

    // Overview-ൽ കാണിക്കാനായി unique ആയുള്ള ക്ലാസ്സുകളുടെ പേരുകൾ മാത്രം ലിസ്റ്റ് ചെയ്യുക
    const uniqueClassNames = Array.from(new Set(classList.map(c => c.className)));

    return (
        <div style={styles.dashboardContainer}>
            {/* Sidebar Section */}
            <div style={styles.sidebar}>
                <h3 style={styles.sidebarTitle}>Admin Hub</h3>
                <nav style={styles.navLinks}>
                    <button 
                        onClick={() => setActiveTab("overview")} 
                        style={activeTab === "overview" ? styles.activeLinkBtn : styles.linkBtn}
                    >
                        Overview
                    </button>
                    <button 
                        onClick={() => setActiveTab("teacher-report")} 
                        style={activeTab === "teacher-report" ? styles.activeLinkBtn : styles.linkBtn}
                    >
                        Teacher Add Activity
                    </button>
                    <button 
                        onClick={() => setActiveTab("marks-report")} 
                        style={activeTab === "marks-report" ? styles.activeLinkBtn : styles.linkBtn}
                    >
                        Student Performance
                    </button>

                    <div style={styles.divider} />

                    <Link to="/add-class" style={styles.link}>Add Class</Link>
                    <Link to="/add-division" style={styles.link}>Add Division</Link>
                    <Link to="/add-subject" style={styles.link}>Add Subject</Link>
                    <Link to="/add-teacher" style={styles.link}>Add Teacher</Link>
                </nav>
                <button onClick={logout} style={styles.logoutBtn}>
                    Sign Out
                </button>
            </div>

            {/* Main Content Section */}
            <div style={styles.mainContent}>
                
                {/* ---------------- OVERVIEW TAB ---------------- */}
                {activeTab === "overview" && (
                    <>
                        <header style={styles.header}>
                            <h2>Welcome Back, Administrator</h2>
                            <p>Manage your school details from here.</p>
                        </header>

                        <div style={styles.statsGrid}>
                            <div style={styles.card}>
                                <div style={styles.cardIcon}>🏫</div>
                                <h3>Total Classes</h3>
                                <h1 style={styles.statsCount}>{totalClasses}</h1>
                            </div>

                            <Link to="/total-teachers" style={styles.card}>
                                <div style={styles.cardIcon}>👥</div>
                                <h3>Total Teachers</h3>
                                <h1 style={styles.statsCount}>{totalTeachers}</h1> 
                            </Link>
                        </div>

                        <div style={styles.tableSection}>
                            <h3 style={styles.sectionTitle}>Registered Classes & Divisions</h3>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.tableHeaderRow}>
                                        <th style={styles.th}>Class Name</th>
                                        <th style={styles.th}>Assigned Divisions</th>
                                        <th style={styles.th}>Subjects</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {classList.map((cls) => {
                                        const assignedDivs = Array.from(
                                            new Set(
                                                divisionList
                                                .filter(div => div.classId?._id === cls._id || div.classId === cls._id)
                                                .map(div => div.divisionName)
                                            )
                                        ).join(", ");

                                        const assignedSubjects = Array.from(
                                            new Set(
                                                subjectList
                                                .filter(sub => sub.classId?._id === cls._id || sub.classId === cls._id)
                                                .map(sub => sub.subjectName)
                                            )
                                        ).join(", ");

                                        return (
                                            <tr key={cls._id} style={styles.tableRow}>
                                                <td style={styles.td}>{cls.className}</td>
                                                <td style={styles.td}>
                                                    {assignedDivs ? (
                                                        <span style={styles.badge}>{assignedDivs}</span>
                                                    ) : (
                                                        <span style={{color: '#94a3b8', fontSize: '13px'}}>No divisions assigned</span>
                                                    )}
                                                </td>
                                                <td style={styles.td}>
                                                    {assignedSubjects ? (
                                                        <span style={styles.badge}>{assignedSubjects}</span>
                                                    ) : (
                                                        <span style={{color: '#94b8b8', fontSize: '13px'}}>No subjects assigned</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* ---------------- TEACHER ADD ACTIVITY TAB ---------------- */}
                {activeTab === "teacher-report" && (
                    <>
                        <header style={styles.header}>
                            <h2>Students Added by Each Teacher</h2>
                            <p>Track which teacher registered students into classes.</p>
                        </header>

                        {/* Filters Panel */}
                        <div style={styles.filterBar}>
                            <div style={styles.filterGroup}>
                                <label style={styles.filterLabel}>Filter by Teacher</label>
                                <select 
                                    style={styles.selectInput} 
                                    value={teacherFilter} 
                                    onChange={(e) => setTeacherFilter(e.target.value)}
                                >
                                    <option value="">All Teachers</option>
                                    {teachers.map(t => (
                                        <option key={t._id} value={t._id}>{t.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={styles.filterGroup}>
                                <label style={styles.filterLabel}>Filter by Class</label>
                                <select 
                                    style={styles.selectInput} 
                                    value={classFilterForTeacher} 
                                    onChange={(e) => setClassFilterForTeacher(e.target.value)}
                                >
                                    <option value="">All Classes</option>
                                    {uniqueClassNames.map((className, idx) => (
                                        <option key={idx} value={className}>{className}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Report Table */}
                        <div style={styles.tableSection}>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.tableHeaderRow}>
                                        <th style={styles.th}>Student Name</th>
                                        <th style={styles.th}>Class & Division</th>
                                        <th style={styles.th}>Roll No</th>
                                        <th style={styles.th}>Added By Teacher</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredAddedStudents.length > 0 ? (
                                        filteredAddedStudents.map((student) => (
                                            <tr key={student._id} style={styles.tableRow}>
                                                <td style={styles.td}>
                                                    <strong>{student.firstName} {student.lastName}</strong>
                                                </td>
                                                <td style={styles.td}>
                                                    {student.studentClass} - {student.division}
                                                </td>
                                                <td style={styles.td}>{student.rollNo}</td>
                                                <td style={styles.td}>
                                                    <span style={styles.teacherBadge}>
                                                        {student.addedBy?.name || "Admin/System"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" style={{...styles.td, textAlign: 'center', color: '#94a3b8'}}>
                                                No records found matching current criteria.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* ---------------- STUDENT PERFORMANCE TAB ---------------- */}
                {activeTab === "marks-report" && (
                    <>
                        <header style={styles.header}>
                            <h2>Academic Marks Report</h2>
                            <p>Review standard performance matrices scored by classes and subjects.</p>
                        </header>

                        {/* Filters Panel */}
                        <div style={styles.filterBar}>
                            <div style={styles.filterGroup}>
                                <label style={styles.filterLabel}>Filter Class</label>
                                <select 
                                    style={styles.selectInput} 
                                    value={classFilterForMarks} 
                                    onChange={(e) => setClassFilterForMarks(e.target.value)}
                                >
                                    <option value="">All Classes</option>
                                    {uniqueClassNames.map((className, idx) => (
                                        <option key={idx} value={className}>{className}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={styles.filterGroup}>
                                <label style={styles.filterLabel}>Filter Division</label>
                                <select 
                                    style={styles.selectInput} 
                                    value={divisionFilterForMarks} 
                                    onChange={(e) => setDivisionFilterForMarks(e.target.value)}
                                >
                                    <option value="">All Divisions</option>
                                    {Array.from(new Set(divisionList.map(d => d.divisionName))).map((divName, idx) => (
                                        <option key={idx} value={divName}>{divName}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={styles.filterGroup}>
                                <label style={styles.filterLabel}>Filter Subject</label>
                                <select 
                                    style={styles.selectInput} 
                                    value={subjectFilter} 
                                    onChange={(e) => setSubjectFilter(e.target.value)}
                                >
                                    <option value="">All Subjects</option>
                                    {Array.from(new Set(subjectList.map(s => s.subjectName))).map((subName, idx) => (
                                        <option key={idx} value={subName}>{subName}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Performance Table */}
                        <div style={styles.tableSection}>
                            <table style={styles.table}>
                                <thead>
                                    <tr style={styles.tableHeaderRow}>
                                        <th style={styles.th}>Student Name</th>
                                        <th style={styles.th}>Roll No</th>
                                        <th style={styles.th}>Class & Division</th>
                                        <th style={styles.th}>Subject Name</th>
                                        <th style={styles.th}>Obtained Marks</th>
                                        <th style={styles.th}>Max Score Possible</th>
                                        <th style={styles.th}>Percentage</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredMarks.length > 0 ? (
                                        filteredMarks.map((record) => {
                                            const total = record.maxMarks || 100;
                                            const score = record.marksObtained || 0;
                                            const percentage = Math.round((score / total) * 100);

                                            return (
                                                <tr key={record._id} style={styles.tableRow}>
                                                    <td style={styles.td}><strong>{record.studentName}</strong></td>
                                                    <td style={styles.td}>{record.rollNo}</td>
                                                    <td style={styles.td}>
                                                        {record.studentClass} - {record.division}
                                                    </td>
                                                    <td style={styles.td}>{record.subjectName}</td>
                                                    <td style={{...styles.td, fontWeight: 'bold'}}>{score}</td>
                                                    <td style={styles.td}>{total}</td>
                                                    <td style={styles.td}>
                                                        <span style={{
                                                            ...styles.badge, 
                                                            background: percentage >= 40 ? "#dcfce7" : "#fee2e2", 
                                                            color: percentage >= 40 ? "#15803d" : "#b91c1c"
                                                        }}>
                                                            {percentage}%
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="7" style={{...styles.td, textAlign: 'center', color: '#94a3b8'}}>
                                                No exam data found matching current criteria.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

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
        fontSize: "14px",
    },
    linkBtn: {
        background: "transparent",
        border: "none",
        color: "#cbd5e1",
        textAlign: "left",
        padding: "12px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "15px",
        transition: "0.3s",
    },
    activeLinkBtn: {
        background: "#334155",
        border: "none",
        color: "#38bdf8",
        fontWeight: "bold",
        textAlign: "left",
        padding: "12px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "15px",
    },
    divider: {
        height: "1px",
        background: "#334155",
        margin: "15px 0",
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
    filterBar: {
        display: "flex",
        gap: "20px",
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
        border: "1px solid #e2e8f0"
    },
    filterGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        flexGrow: 1,
    },
    filterLabel: {
        fontSize: "12px",
        fontWeight: "bold",
        color: "#64748b"
    },
    selectInput: {
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #cbd5e1",
        background: "#fff",
        color: "#334155",
        fontSize: "14px"
    },
    tableSection: {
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
    },
    teacherBadge: {
        background: "#faf5ff",
        color: "#6b21a8",
        padding: "4px 10px",
        borderRadius: "6px",
        fontWeight: "600",
        fontSize: "12px",
        display: "inline-block"
    }
};

export default Admin;
