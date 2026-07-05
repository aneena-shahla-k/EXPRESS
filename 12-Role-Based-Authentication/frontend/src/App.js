import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import './App.css';
import Login from "./Login";
import Admin from "./Admin";
import Register from "./Register";
import Dashboard from "./Dashboard";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));


//=====Prevent Back Button after Logout
useEffect(() => {
  window.history.pushState(null, "", window.location.href);
  window.onpopstate = () => {
    window.history.pushState(null, "", window.location.href);
  };
},[]);


  return (
    <BrowserRouter>
        <Routes>

          <Route path="/" element= { token ? ( role === "admin" ? <Navigate to= "/admin" /> : <Navigate to= "/dashboard" />)
                            : ( <Login setToken={setToken} setRole={setRole} /> ) } />

          <Route path="/dashboard" element={token ? <Dashboard/> : <Navigate to="/" />} />

          <Route path="/register" element={ <Register />} />


          <Route path="/admin" element={token && role === "admin" ? <Admin /> : <Navigate to= "/" />}
        />

        </Routes>

    </BrowserRouter>
  );
}


export default App;
