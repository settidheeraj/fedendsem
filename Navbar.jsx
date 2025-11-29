import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar({ role, onLogout }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const storedName = localStorage.getItem("userName") || "Demo User";
  const storedEmail = localStorage.getItem("userEmail") || "demo@example.com";

  const isStudent = role === "student";
  const isTeacher = role === "teacher";

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    }
    navigate("/");
  };

  const currentRoleLabel = isTeacher ? "Teacher" : "Student";

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link
          to={
            isStudent
              ? "/student/dashboard"
              : isTeacher
              ? "/teacher/dashboard"
              : "/"
          }
          className="logo"
        >
          EduAssign
        </Link>

        <nav className="nav-links">
          {isStudent && (
            <>
              <Link
                to="/student/dashboard"
                className={
                  location.pathname === "/student/dashboard"
                    ? "active-link"
                    : ""
                }
              >
                Dashboard
              </Link>
              <Link
                to="/student/assignments"
                className={
                  location.pathname === "/student/assignments"
                    ? "active-link"
                    : ""
                }
              >
                Assignments
              </Link>
              <Link
                to="/student/grades"
                className={
                  location.pathname === "/student/grades" ? "active-link" : ""
                }
              >
                Grades
              </Link>
            </>
          )}

          {isTeacher && (
            <>
              <Link
                to="/teacher/dashboard"
                className={
                  location.pathname === "/teacher/dashboard"
                    ? "active-link"
                    : ""
                }
              >
                Dashboard
              </Link>
              <Link
                to="/teacher/create-assignment"
                className={
                  location.pathname === "/teacher/create-assignment"
                    ? "active-link"
                    : ""
                }
              >
                Create
              </Link>
            </>
          )}
        </nav>
      </div>

      <div className="nav-profile">
        <div
          className="profile-icon"
          onClick={() => setOpen((prev) => !prev)}
        >
          {storedName.charAt(0).toUpperCase()}
        </div>

        {open && (
          <div className="profile-dropdown">
            <p className="name">{storedName}</p>
            <p className="email">{storedEmail}</p>
            <p className="role">{currentRoleLabel}</p>

            <button
              className="logout-btn"
              type="button"
              onClick={handleLogoutClick}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
