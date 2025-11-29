import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";

import StudentDashboard from "./pages/Student/StudentDashboard.jsx";
import StudentAssignments from "./pages/Student/StudentAssignments.jsx";
import StudentGrades from "./pages/Student/StudentGrades.jsx";

import TeacherDashboard from "./pages/teacher/TeacherDashboard.jsx";
import CreateAssignment from "./pages/teacher/CreateAssignment.jsx";

function App() {
  // Load initial role from localStorage (if present)
  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || null;
  });

  const location = useLocation();

  const isLoginPage = location.pathname === "/";
  const isAuthenticated = role !== null;

  // In case role was added to storage from somewhere else, keep in sync
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole && !role) {
      setRole(storedRole);
    }
  }, [role]);

  // When user logs in successfully
  const handleLogin = (newRole) => {
    setRole(newRole);
    localStorage.setItem("role", newRole);
  };

  // When user logs out from navbar
  const handleLogout = () => {
    setRole(null);
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
  };

  return (
    <div className="app-root">
      {/* Hide navbar on login page */}
      {!isLoginPage && <Navbar role={role} onLogout={handleLogout} />}

      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login onLogin={handleLogin} />} />

        {/* STUDENT ROUTES */}
        <Route
          path="/student/dashboard"
          element={
            isAuthenticated && role === "student" ? (
              <StudentDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/student/assignments"
          element={
            isAuthenticated && role === "student" ? (
              <StudentAssignments />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/student/grades"
          element={
            isAuthenticated && role === "student" ? (
              <StudentGrades />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* TEACHER ROUTES */}
        <Route
          path="/teacher/dashboard"
          element={
            isAuthenticated && role === "teacher" ? (
              <TeacherDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/teacher/create-assignment"
          element={
            isAuthenticated && role === "teacher" ? (
              <CreateAssignment />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
