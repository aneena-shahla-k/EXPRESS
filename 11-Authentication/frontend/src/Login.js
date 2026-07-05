import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            // FIX: Updated endpoint path to include /api/auth
            const res = await fetch("http://localhost:5001/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok){
                localStorage.setItem("token", data.token);
                setUser(data.user); // Now contains { id, name, email, role }
                navigate("/dashboard");
            } else {
                alert(data.message);
            }
        } catch (error){
            console.error("Login error:", error);
        }
    };

    return(
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button className="btn btn-primary" type="submit">Login</button>
            </form>
            <Link to="/register">Registration</Link>
        </div>
    );
};

export default Login;
