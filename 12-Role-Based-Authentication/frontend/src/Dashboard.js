import React from "react";

function Dashboard(){

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return (
        <div>
            <h2>User Dashboard</h2>
            <button onClick={logout}>Logout </button>
        </div>
    );
}

export default Dashboard;