import React, { useState } from 'react'
import axios from "axios"
import { Link, useNavigate } from "react-router-dom";

function Login({ setToken, setRole }) {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const res = await axios.post("http://localhost:5001/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);

            setToken(res.data.token);
            setRole(res.data.role);

            // ===== Redirect based on role =====

            if (res.data.role === "admin") {

                navigate("/admin");

            } else if (res.data.role === "developer") {

                navigate("/developer");

            } else {

                navigate("/dashboard");
            }

        } catch (err) {

            alert(err.response?.data?.msg || "Login Failed");
        }
    };

    return (

        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(to right, #667eea, #764ba2)",
                fontFamily: "Arial, sans-serif",
            }}
        >

            <div
                style={{
                    background: "#fff",
                    padding: "40px",
                    borderRadius: "15px",
                    width: "450px",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                    textAlign: "center",
                }}
            >

                <h2
                    style={{
                        marginBottom: "25px",
                        color: "#333",
                        fontSize: "28px",
                    }}
                >
                    Login
                </h2>

                <input
                    placeholder='Email'
                    type='email'
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginBottom: "15px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        fontSize: "16px",
                        outline: "none",
                    }}
                />

                <input
                    placeholder='Password'
                    type='password'
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginBottom: "20px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        fontSize: "16px",
                        outline: "none",
                    }}
                />

                <button
                    onClick={login}
                    style={{
                        width: "100%",
                        padding: "12px",
                        backgroundColor: "#667eea",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        cursor: "pointer",
                        transition: "0.3s",
                    }}
                    onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#5a67d8")
                    }
                    onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#667eea")
                    }
                >
                    Login
                </button>

                <p
                    style={{
                        marginTop: "20px",
                        fontSize: "14px",
                        color: "#555",
                    }}
                >
                    Don’t have an account?{" "}

                    <Link
                        to="/register"
                        style={{
                            color: "#667eea",
                            textDecoration: "none",
                            fontWeight: "bold",
                        }}
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Login;