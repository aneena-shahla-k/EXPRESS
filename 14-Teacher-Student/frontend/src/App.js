import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import Login from "./components/Login";
import Register from "./components/Register";
import Admin from "./components/Admin";
import AddClass from "./components/AddClass";
import AddDivision from "./components/AddDivision";
import AddSubject from "./components/AddSubject";
import AddTeacher from "./components/AddTeacher";
import TotalTeachers from "./components/TotalTeachers";
import TeacherDashboard from "./components/TeacherDashboard";
import AddStudents from "./components/AddStudents";
import AddMark from "./components/AddMark";
import MarksReport from "./components/MarksReport";



function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  // Storage മാറ്റങ്ങൾ അപ്പപ്പോൾ അറിയാൻ (State sync)
  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);
  
  // Prevent Back Button after Logout
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () => {
      window.history.pushState(null, "", window.location.href);
    };
  }, []);

  // റോൾ അനുസരിച്ച് പോകേണ്ട കറക്റ്റ് പേജ് തീരുമാനിക്കുന്ന ഫങ്ക്ഷൻ
  const getRedirectPath = (userRole) => {
    if (userRole === "admin") return "/admin";
    if (userRole === "teacher") return "/teacher-dashboard";
    return null;
  };
  
  return (
    <BrowserRouter>
        <Routes>
            {/* 1. Login/Root Route */}
            <Route 
              path="/" 
              element={ 
                token && getRedirectPath(role) ? (
                  <Navigate to={getRedirectPath(role)} replace />
                ) : ( 
                  <Login setToken={setToken} setRole={setRole} /> 
                ) 
              } 
            />

            <Route path="/register" element={<Register />} />

            {/* 2. Admin Routes */}
            <Route path="/admin" element={token && role === "admin" ? <Admin /> : <Navigate to="/" replace />} />
            <Route path="/add-class" element={token && role === "admin" ? <AddClass /> : <Navigate to="/" replace />} />
            <Route path="/add-division" element={token && role === "admin" ? <AddDivision /> : <Navigate to="/" replace />} />
            <Route path="/add-subject" element={token && role === "admin" ? <AddSubject /> : <Navigate to="/" replace />} />
            <Route path="/add-teacher" element={token && role === "admin" ? <AddTeacher /> : <Navigate to="/" replace />} />
            <Route path="/total-teachers" element={<TotalTeachers />} />

            {/* 3. Teacher Protected Route */}
            <Route path="/teacher-dashboard" element={token && role === "teacher" ? <TeacherDashboard /> : <Navigate to="/" replace />} />
            <Route path="/add-student" element={token && role === "teacher" ? <AddStudents /> : <Navigate to="/" replace />} />
            <Route path="/add-mark" element={token && role === "teacher" ? <AddMark /> : <Navigate to="/" replace />} />
            <Route path="/marks-report" element={token && role === "teacher" ? <MarksReport /> : <Navigate to="/" replace />} />


            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;