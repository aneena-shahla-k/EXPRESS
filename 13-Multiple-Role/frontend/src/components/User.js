import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function User({ setToken, setRole }) {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
    const fetchMyProjects = async () => {
        try {
            const res = await axios.get("http://localhost:5001/api/my-projects", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setProjects(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching projects:", err);
            setLoading(false);
        }
    };

    if (token) {
        fetchMyProjects();
    }
}, [token]);
       
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setToken(null);
        setRole(null);
        navigate("/");
    };

    // ... (keep the imports and useEffect the same)

return (
    <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4 bg-white p-4 shadow-sm rounded-3">
            <div>
                <h2 className="fw-bold mb-0">Client Dashboard</h2>
                <p className="text-muted mb-0">Track your active projects and progress</p>
            </div>
            <button onClick={handleLogout} className="btn btn-outline-danger px-4 rounded-pill">
                Logout
            </button>
        </div>

        <div className="row">
            {loading ? (
                <div className="text-center mt-5">
                    <div className="spinner-border text-primary" role="status"></div>
                </div>
            ) : projects.length > 0 ? (
                projects.map((project) => (
                    <div className="col-md-6 col-lg-4 mb-4" key={project._id}>
                        <div className="card h-100 border-0 shadow-sm rounded-4">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <h5 className="card-title fw-bold text-dark">{project.title}</h5>
                                    <span className={`badge ${project.status === 'Completed' ? 'bg-success' : 'bg-warning'} rounded-pill`}>
                                        {project.status}
                                    </span>
                                </div>
                                <p className="card-text text-muted" style={{ fontSize: "0.95rem" }}>
                                    {project.description}
                                </p>
                                {/* Developer details have been removed from here */}
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="col-12 text-center py-5">
                    <h4 className="text-muted">No projects found.</h4>
                </div>
            )}
        </div>
    </div>
);
}

export default User;