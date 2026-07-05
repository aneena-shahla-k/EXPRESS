import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if(!token){
      setLoading(false);
      return;
    }
    
    // FIX: Updated verification link to point to the correct prefixed path
    fetch("http://localhost:5001/api/auth/user",  {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => res.json())
    .then((data) => {
      // In Mongoose, checking for data._id works seamlessly
      if(data?._id){
        setUser(data);
      } else {
        localStorage.removeItem("token");
      }
    })
    .catch(() => {
      localStorage.removeItem("token");
    })
    .finally(() => setLoading(false));
  }, []);

  if(loading){
    return <p>Loading...</p>
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected General Dashboard */}
        <Route path="/dashboard" element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
