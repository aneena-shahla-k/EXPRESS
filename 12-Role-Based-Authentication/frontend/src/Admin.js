import React from "react";

function Admin(){

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return(
        <div>
            <h2>Admin Panel</h2>
            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Admin;