import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Simple Lucide-style Icon
const BriefcaseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '12px' }}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
);

function CreateProject() {
    const navigate = useNavigate();
    
    const [project, setProject] = useState({
        title: "",
        description: "",
        client: ""
    });

    const [clients, setClients] = useState([]); 

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get("http://localhost:5001/api/clients", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setClients(response.data); 
            } catch (err) {
                console.error("Error fetching clients:", err);
            }
        };
        fetchClients();
    }, []);

    const handleChange = (e) => {
        setProject({ ...project, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login as admin first");
            return;
        }

        try {
            await axios.post(
                "http://localhost:5001/api/projects/add", 
                project, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Project Created Successfully! ✨");
            navigate("/admin"); 
        } catch (err) {
            alert(err.response?.data?.msg || "Error creating project");
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <div style={styles.iconCircle}>
                        <BriefcaseIcon />
                    </div>
                    <h2 style={styles.title}>Create New Project</h2>
                    <p style={styles.subtitle}>Set up a new workspace for your client.</p>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Project Title</label>
                        <input 
                            type="text" 
                            name="title" 
                            placeholder="e.g. E-commerce Platform"
                            style={styles.input} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Description</label>
                        <textarea 
                            name="description" 
                            placeholder="Describe the scope and deliverables..."
                            style={styles.textarea} 
                            rows="4" 
                            onChange={handleChange} 
                            required 
                        ></textarea>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Assign Client</label>
                        <select 
                            name="client" 
                            style={styles.select} 
                            onChange={handleChange} 
                            required
                        >
                            <option value="">Select a registered client</option>
                            {clients.map((user) => (
                                <option key={user._id} value={user.name}>
                                    {user.name} 
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={styles.buttonContainer}>
                        <button 
                            type="button" 
                            onClick={() => navigate("/admin")} 
                            style={styles.cancelBtn}
                        >
                            Cancel
                        </button>
                        <button type="submit" style={styles.submitBtn}>
                            Create Project
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

const styles = {
    pageWrapper: {
        minHeight: "100vh",
        background: "#F8FAFC", // Light slate background
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "'Inter', system-ui, sans-serif"
    },
    card: {
        background: "#FFFFFF",
        width: "100%",
        maxWidth: "500px",
        padding: "40px",
        borderRadius: "24px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
        border: "1px solid #E2E8F0"
    },
    header: {
        textAlign: "center",
        marginBottom: "32px"
    },
    iconCircle: {
        width: "56px",
        height: "56px",
        background: "#F1F5F9",
        borderRadius: "16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 16px auto",
        color: "#0F172A"
    },
    title: {
        fontSize: "24px",
        fontWeight: "700",
        color: "#0F172A",
        margin: "0 0 8px 0",
        letterSpacing: "-0.5px"
    },
    subtitle: {
        fontSize: "14px",
        color: "#64748B",
        margin: 0
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },
    inputGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },
    label: {
        fontSize: "13px",
        fontWeight: "600",
        color: "#475569",
        marginLeft: "4px"
    },
    input: {
        padding: "12px 16px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        fontSize: "14px",
        outline: "none",
        transition: "border 0.2s",
        ":focus": { border: "1px solid #0F172A" }
    },
    textarea: {
        padding: "12px 16px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        fontSize: "14px",
        outline: "none",
        resize: "none"
    },
    select: {
        padding: "12px 16px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "#F8FAFC",
        fontSize: "14px",
        cursor: "pointer",
        outline: "none"
    },
    buttonContainer: {
        display: "flex",
        gap: "12px",
        marginTop: "12px"
    },
    cancelBtn: {
        flex: 1,
        padding: "12px",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
        background: "transparent",
        color: "#64748B",
        fontWeight: "600",
        fontSize: "14px",
        cursor: "pointer"
    },
    submitBtn: {
        flex: 2,
        padding: "12px",
        borderRadius: "12px",
        border: "none",
        background: "#0F172A", // Dark Slate / Black
        color: "#FFFFFF",
        fontWeight: "600",
        fontSize: "14px",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)"
    }
};

export default CreateProject;