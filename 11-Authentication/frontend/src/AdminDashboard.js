import React from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token"); //remove JWT
        setUser(null);
        navigate("/login");
    };

    return(
        <div>
            <h2>Welcome, {user?.name}</h2>
            <button className="btn btn-primary" onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default AdminDashboard;