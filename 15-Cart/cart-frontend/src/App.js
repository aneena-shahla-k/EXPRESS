import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import ClientHome from './pages/ClientHome';
import ProtectedRoute from './components/ProtectedRoute';
import Cart from './pages/Cart';
import Invoice from './pages/Invoice';


function App() {
  return (
    <Router>
      <Routes>
        {/* Public Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Client/User Routes */}
        <Route path="/" element={
            <ProtectedRoute allowedRole="client">
              <ClientHome />
            </ProtectedRoute>
          } 
        />

        {/* Separate Cart Page */}
        <Route path="/cart" element={
            <ProtectedRoute allowedRole="client">
              <Cart />
            </ProtectedRoute>
          } 
        />

        {/* 2. NEW: Protected Checkout Page Route */}
        <Route path="/invoice" element={
            <ProtectedRoute allowedRole="client">
              <Invoice />
            </ProtectedRoute>
          } 
        />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
