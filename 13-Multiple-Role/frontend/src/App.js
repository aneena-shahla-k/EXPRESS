import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

import Login from "./components/Login";
import Register from "./components/Register";

import User from "./components/User";
import Admin from "./components/Admin";
import Developer from "./components/Developer";
import CreateProject from "./CreateProject";
import AssignProject from "./components/AssignProject";
import Report from "./components/Report";

function App() {

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    const handlePopState = () => {
      if (!localStorage.getItem("token")) {
        window.history.pushState(null, "", "/");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const getRedirectPath = () => {
    switch (role) {
      case "admin": return "/admin";
      case "developer": return "/developer";
      case "client": return "/dashboard";
      default: return "/";
    }
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* ===== Login ===== */}
        <Route
          path="/"
          element={
            token ? <Navigate to={getRedirectPath()} replace /> : <Login setToken={setToken} setRole={setRole} />
          }
        />

        {/* ===== Register ===== */}
        <Route
          path="/register"
          element={
            token ? <Navigate to={getRedirectPath()} replace /> : <Register />
          }
        />

        {/* ===== User Dashboard ===== */}
        <Route
          path="/dashboard"
          element={
            token && role === "client" ? <User setToken={setToken} setRole={setRole} /> : <Navigate to="/" replace />
          }
        />

        {/* ===== Admin Panel ===== */}
        <Route
          path="/admin"
          element={
            token && role === "admin" ? <Admin setToken={setToken} setRole={setRole} /> : <Navigate to="/" replace />
          }
        />

        {/* ===== Create Project (New - Admin Only) ===== */}
        <Route
          path="/create-project"
          element={
            token && role === "admin" ? (
              <CreateProject />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/assign-project"
          element={
            token && role === "admin" ? (
              <AssignProject />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route path="/reports" element={<Report />} />

        {/* ===== Developer Panel ===== */}
        <Route
          path="/developer"
          element={
            token && role === "developer" ? <Developer setToken={setToken} setRole={setRole} /> : <Navigate to="/" replace />
          }
        />

        {/* ===== Invalid Routes ===== */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;