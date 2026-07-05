import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddClass() {
    const navigate = useNavigate();
    
    // Updated state to include classNumeric
    const [formData, setFormData] = useState({
        className: "",
        classNumeric: ""
    });

    const handleChange = (e) => {
        const value = e.target.value;
        if (value) {
            setFormData({ 
                className: `Standard ${value}`,
                classNumeric: Number(value) 
            });
        }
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
                "http://localhost:5001/api/add-class/add", 
                formData, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Class Added Successfully! ✨");
            navigate("/admin"); 
        } catch (err) {
            alert(err.response?.data?.msg || "Error adding class");
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Create New Class</h2>
                </div>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Select Class Grade</label>
                        <select name="className" style={styles.select} onChange={handleChange} required>
                            <option value="">Choose a class...</option>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                <option key={num} value={num}>{num}</option>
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
                            Create Class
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
        background: "#F8FAFC",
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
    header: { textAlign: "center", marginBottom: "32px" },
    title: { fontSize: "24px", fontWeight: "700", color: "#0F172A", margin: "0", letterSpacing: "-0.5px" },
    form: { display: "flex", flexDirection: "column", gap: "20px" },
    inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
    label: { fontSize: "13px", fontWeight: "600", color: "#475569", marginLeft: "4px" },
    select: { padding: "12px 16px", borderRadius: "12px", border: "1px solid #E2E8F0", background: "#F8FAFC", outline: "none" },
    buttonContainer: { display: "flex", gap: "12px", marginTop: "12px" },
    cancelBtn: { flex: 1, padding: "12px", borderRadius: "12px", border: "1px solid #E2E8F0", background: "transparent", color: "#64748B", fontWeight: "600", cursor: "pointer" },
    submitBtn: { flex: 2, padding: "12px", borderRadius: "12px", border: "none", background: "#0F172A", color: "#FFFFFF", fontWeight: "600", cursor: "pointer" }
};
