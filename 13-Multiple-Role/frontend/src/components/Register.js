import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    // Puthiya state: Default aayi 'client' select cheythirikkum
    const [role, setRole] = useState("client"); 

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Backend-ilek 'role' koode ayaykkunnu
            const res = await axios.post("http://localhost:5001/register", {
                name,
                email,
                password,
                role, 
            });

            alert(res.data.msg);
            navigate("/");
        } catch (err) {
            // Error handling kure koodi safe aakkunnu
            const errorMsg = err.response?.data?.msg || "Registration failed!";
            alert(errorMsg);
            console.error(err);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Create Account</h2>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        style={styles.input}
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={styles.input}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={styles.input}
                    />

                    {/* --- Dropdown for Role --- */}
                    <div style={styles.selectWrapper}>
                        <label style={styles.label}>Register as:</label>
                        <select 
                            value={role} 
                            onChange={(e) => setRole(e.target.value)}
                            style={styles.select}
                        >
                            <option value="client">Client</option>
                            <option value="developer">Developer</option>
                        </select>
                    </div>

                    <button type="submit" style={styles.button}>
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f9",
        fontFamily: "Arial, sans-serif"
    },
    card: {
        width: "450px",
        padding: "35px",
        borderRadius: "15px",
        background: "#fff",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    },
    title: {
        textAlign: "center",
        marginBottom: "25px",
        color: "#333",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
    },
    input: {
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "16px",
        outline: "none",
    },
    selectWrapper: {
        display: "flex",
        flexDirection: "column",
        gap: "5px",
    },
    label: {
        fontSize: "14px",
        color: "#666",
        marginLeft: "5px",
    },
    button: {
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        background: "#007bff",
        color: "#fff",
        fontSize: "16px",
        cursor: "pointer",
        transition: "0.3s",
        marginTop: "10px"
    },
    select: {
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "16px",
        background: "#fff",
        cursor: "pointer",
        outline: "none",
        width: "100%",
        appearance: "none", // Default browser arrow kalayaan
        backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 12px top 50%", // Arrow right side-il vekkan
        backgroundSize: "12px auto",
        transition: "border-color 0.3s",
    },
    selectFocus: {
        borderColor: "#007bff",
    }
};

export default Register;