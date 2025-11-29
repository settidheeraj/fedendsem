import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login({ onLogin }) {
  const [role, setRole] = useState("student");
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateLogin = ({ email, password }) => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 4) {
      newErrors.password = "Password must be at least 4 characters.";
    }

    return newErrors;
  };

  const validateRegister = ({ name, email, password, confirmPassword }) => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      newErrors.name = "Name is required.";
    }

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 4) {
      newErrors.password = "Password must be at least 4 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    if (mode === "login") {
      const email = form.email.value.trim();
      const password = form.password.value.trim();

      const validationErrors = validateLogin({ email, password });
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      const derivedName = email.split("@")[0] || "Demo User";

      // Store basic user info in localStorage (front-end demo only)
      localStorage.setItem("role", role);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userName", derivedName);

      onLogin(role);

      if (role === "student") {
        navigate("/student/dashboard");
      } else {
        navigate("/teacher/dashboard");
      }
    } else {
      // REGISTER MODE
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const password = form.password.value.trim();
      const confirmPassword = form.confirmPassword.value.trim();

      const validationErrors = validateRegister({
        name,
        email,
        password,
        confirmPassword,
      });

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});

      // Store demo registered user in localStorage (front-end only)
      const user = { name, email, role };
      localStorage.setItem("registeredUser", JSON.stringify(user));
      localStorage.setItem("role", role);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userName", name);

      onLogin(role);

      if (role === "student") {
        navigate("/student/dashboard");
      } else {
        navigate("/teacher/dashboard");
      }
    }
  };

  return (
    <div className="auth-page">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-logo">
          <div className="nav-logo-circle">🎓</div>
          <div>
            <h1 className="auth-title">EduAssign</h1>
            <p className="auth-subtitle">Assignment Management System</p>
          </div>
        </div>

        <h2 className="auth-heading">
          {mode === "login" ? "Welcome Back" : "Create an account"}
        </h2>
        <p className="auth-text">
          {mode === "login"
            ? "Sign in to your account to continue"
            : "Sign up to get started as a student or teacher"}
        </p>

        {/* ROLE TOGGLE */}
        <div className="auth-toggle">
          <button
            type="button"
            onClick={() => setRole("student")}
            className={
              role === "student"
                ? "auth-toggle-btn auth-toggle-btn-active"
                : "auth-toggle-btn"
            }
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole("teacher")}
            className={
              role === "teacher"
                ? "auth-toggle-btn auth-toggle-btn-active"
                : "auth-toggle-btn"
            }
          >
            Teacher
          </button>
        </div>

        {/* FORM */}
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label className="auth-label">
              Full Name
              <input
                name="name"
                type="text"
                className={
                  errors.name ? "auth-input auth-input-error" : "auth-input"
                }
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="auth-error-text">{errors.name}</p>
              )}
            </label>
          )}

          <label className="auth-label">
            Email
            <input
              name="email"
              type="email"
              className={
                errors.email ? "auth-input auth-input-error" : "auth-input"
              }
              placeholder="dheerajnandan93@gmail.com"
              defaultValue={
                mode === "login" ? "dheerajnandan93@gmail.com" : ""
              }
            />
            {errors.email && (
              <p className="auth-error-text">{errors.email}</p>
            )}
          </label>

          <label className="auth-label">
            Password
            <input
              name="password"
              type="password"
              className={
                errors.password ? "auth-input auth-input-error" : "auth-input"
              }
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="auth-error-text">{errors.password}</p>
            )}
          </label>

          {mode === "register" && (
            <label className="auth-label">
              Confirm Password
              <input
                name="confirmPassword"
                type="password"
                className={
                  errors.confirmPassword
                    ? "auth-input auth-input-error"
                    : "auth-input"
                }
                placeholder="Re-enter password"
              />
              {errors.confirmPassword && (
                <p className="auth-error-text">{errors.confirmPassword}</p>
              )}
            </label>
          )}

          <button type="submit" className="primary-btn auth-submit">
            {mode === "login" ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <p className="auth-footer-link">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <span onClick={() => setMode("register")}>Sign up</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Sign in</span>
            </>
          )}
        </p>

        <p className="auth-demo-note">
          {mode === "login"
            ? "Demo: Use any email/password combination."
            : "Note: This is a front-end demo registration (no real server yet)."}
        </p>
      </motion.div>
    </div>
  );
}
