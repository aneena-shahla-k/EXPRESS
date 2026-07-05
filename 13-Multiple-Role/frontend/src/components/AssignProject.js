import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AssignProject() {
    const [projects, setProjects] = useState([]);
    const [developers, setDevelopers] = useState([]);
    const [tempAssignments, setTempAssignments] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    // 1. Add search state
    const [searchQuery, setSearchQuery] = useState("");
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchData = async () => {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            try {
                const projRes = await axios.get("http://localhost:5001/api/projects", config);
                const devRes = await axios.get("http://localhost:5001/api/developers", config);
                setProjects(projRes.data);
                setDevelopers(devRes.data);

                const initial = {};
                projRes.data.forEach(p => {
                    initial[p._id] = p.assignedDevId || "";
                });
                setTempAssignments(initial);
            } catch (err) {
                console.error("Error fetching data", err);
            }
        };
        fetchData();
    }, [token]);

    // 2. Filter projects based on search query
    const filteredProjects = projects.filter((project) =>
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSelectChange = (projectId, devId) => {
        setTempAssignments(prev => ({
            ...prev,
            [projectId]: devId
        }));
    };

    const handleSaveAll = async () => {
        setIsSaving(true);
        const config = { headers: { Authorization: `Bearer ${token}` } };

        try {
            const updates = projects.filter(p => tempAssignments[p._id] !== (p.assignedDevId || ""));

            const requests = updates.map(p => {
                const devId = tempAssignments[p._id];
                const devName = developers.find(d => d._id === devId)?.name || "Not Assigned";
                return axios.put(`http://localhost:5001/api/projects/assign/${p._id}`, 
                    { devId: devId || null, devName }, 
                    config
                );
            });

            await Promise.all(requests);
            alert("All changes saved successfully!");
            
            const projRes = await axios.get("http://localhost:5001/api/projects", config);
            setProjects(projRes.data);
        } catch (err) {
            console.error(err);
            alert("Error saving some changes");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="container-fluid py-5" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold text-dark mb-1">Assign Projects</h2>
                        <p className="text-muted">Manage and allocate tasks to your development team</p>
                    </div>
                    <div className="d-flex gap-2">
                        <button 
                            className="btn btn-primary px-4 rounded-pill shadow-sm"
                            onClick={handleSaveAll}
                            disabled={isSaving}
                        >
                            {isSaving ? "Saving..." : "Save All Changes"}
                        </button>
                        <Link to="/admin" className="btn btn-outline-dark px-4 rounded-pill shadow-sm">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>

                {/* 3. Search Bar UI */}
                <div className="mb-4">
                    <div className="input-group shadow-sm rounded-3 overflow-hidden" style={{ maxWidth: "400px" }}>
                        <span className="input-group-text border-0 bg-white">
                            <i className="bi bi-search text-muted"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control border-0 py-2" 
                            placeholder="Search by title or description..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-white border-bottom">
                                    <tr>
                                        <th className="py-4 ps-4 fw-bold text-secondary text-uppercase fs-7">Project Title</th>
                                        <th className="py-4 fw-bold text-secondary text-uppercase fs-7">Description</th>
                                        <th className="py-4 pe-4 fw-bold text-secondary text-uppercase fs-7">Assigned Developer</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* 4. Map over filteredProjects instead of projects */}
                                    {filteredProjects.length > 0 ? (
                                        filteredProjects.map((project) => (
                                            <tr key={project._id}>
                                                <td className="ps-4 py-3">
                                                    <div className="fw-bold text-dark">{project.title}</div>
                                                    <span className={`badge fw-normal ${
                                                        project.status === 'Completed' 
                                                            ? 'bg-success-subtle text-success border border-success-subtle' 
                                                            : project.status === 'In Progress'
                                                                ? 'bg-primary-subtle text-primary border border-primary-subtle'
                                                                : 'bg-warning-subtle text-warning border border-warning-subtle'
                                                    }`}>
                                                        {project.status}
                                                    </span>
                                                </td>
                                                <td className="text-muted" style={{ maxWidth: "350px" }}>
                                                    {project.description}
                                                </td>
                                                <td className="pe-4">
                                                    <select 
                                                        className="form-select border-0 bg-light rounded-3 shadow-sm"
                                                        value={tempAssignments[project._id] || ""}
                                                        onChange={(e) => handleSelectChange(project._id, e.target.value)}
                                                    >
                                                        <option value="">-- Unassigned --</option>
                                                        {developers.map(dev => (
                                                            <option key={dev._id} value={dev._id}>{dev.name}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="text-center py-5 text-muted">
                                                No projects found matching "{searchQuery}"
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AssignProject;