import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddDivision() {
    const navigate = useNavigate();
    
    const [classes, setClasses] = useState([]);
    const [formData, setFormData] = useState({
        divisionName: "",
        classId: ""
    });

    useEffect (() => {
        const fetchClasses = async () => {
            try {
                const res = await axios.get("http://localhost:5001/api/add-class");
                setClasses(res.data);
            } catch (err) {
                console.error("Error fetching classes:", err);
            }
        };
        fetchClasses();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData,[e.target.name]: e.target.value });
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
                "http://localhost:5001/api/add-division/add", 
                formData, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Division Added Successfully! ✨");
            navigate("/admin"); 
        } catch (err) {
            alert(err.response?.data?.msg || "Error adding division");
        }
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Create New Division</h2>
                </div>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Select Class Grade</label>
                        <select name="classId" style={styles.select} onChange={handleChange} value={formData.classId} required>
                            <option value="">Choose a class...</option>
                            {classes.map((cls) => (
                                <option key={cls._id} value={cls._id}>{cls.className}</option>
                            ))}
                        </select>
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Select Division</label>
                        <select name="divisionName" style={styles.select} onChange={handleChange} required>
                            <option value="">Choose a division...</option>
                            {["A" , "B" , "C"].map((div) => (
                                <option key={div} value={div}>{div}</option>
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
                            Add Division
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
