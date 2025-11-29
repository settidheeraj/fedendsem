import React from "react";
import { motion } from "framer-motion";

const teacherAssignments = [
  {
    id: 1,
    title: "React Fundamentals Project",
    subject: "Web Development",
    due: "Nov 15, 2025",
    points: 100,
    submissions: 0,
    graded: 0,
  },
  {
    id: 2,
    title: "State Management with Redux",
    subject: "Web Development",
    due: "Nov 20, 2025",
    points: 100,
    submissions: 0,
    graded: 0,
  },
  {
    id: 3,
    title: "API Integration Assignment",
    subject: "Web Development",
    due: "Nov 10, 2025",
    points: 50,
    submissions: 1,
    graded: 1,
  },
];

export default function TeacherDashboard() {
  const totalAssignments = teacherAssignments.length;
  const totalSubmissions = teacherAssignments.reduce(
    (acc, a) => acc + a.submissions,
    0
  );
  const totalGraded = teacherAssignments.reduce(
    (acc, a) => acc + a.graded,
    0
  );
  const pendingGrading = totalSubmissions - totalGraded;

  const gradedPercent =
    totalSubmissions === 0
      ? 0
      : Math.round((totalGraded / totalSubmissions) * 100);

  return (
    <main className="page-root">
      {/* Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="page-title">Teacher Dashboard</h1>
          <p className="page-subtitle">
            Manage assignments and track student submissions
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.96 }}
          className="primary-btn"
          onClick={() => {
            // simple redirect to create-assignment page
            window.location.href = "/teacher/create-assignment";
          }}
        >
          + Create Assignment
        </motion.button>
      </motion.section>

      {/* Top metric cards */}
      <section className="grid-4">
        <div className="card-metric">
          <p className="metric-title">Total Assignments</p>
          <p className="metric-value">{totalAssignments}</p>
          <p className="assignment-meta">Created</p>
        </div>

        <div className="card-metric">
          <p className="metric-title">Total Submissions</p>
          <p className="metric-value">{totalSubmissions}</p>
          <p className="assignment-meta">Received</p>
        </div>

        <div className="card-metric">
          <p className="metric-title">Pending Grading</p>
          <p className="metric-value">{pendingGrading}</p>
          <p className="assignment-meta">Need attention</p>
        </div>

        <div className="card-metric">
          <p className="metric-title">Graded</p>
          <p className="metric-value">{totalGraded}</p>
          <p className="assignment-meta">Completed</p>
        </div>
      </section>

      {/* Charts-style cards */}
      <section className="teacher-charts-grid">
        <div className="section-card teacher-chart-card">
          <h2 className="section-title">Submissions by Assignment</h2>
          <p className="section-subtitle">Number of submissions received</p>

          <div className="submissions-bars">
            {teacherAssignments.map((a) => (
              <div key={a.id} className="submissions-bar-row">
                <span className="submissions-bar-label">
                  {a.title.split(" ")[0]}&nbsp;…
                </span>
                <div className="submissions-bar-track">
                  <div
                    className="submissions-bar-fill"
                    style={{
                      width:
                        a.submissions === 0
                          ? "6%"
                          : `${Math.min(a.submissions * 40, 100)}%`,
                    }}
                  />
                </div>
                <span className="submissions-bar-count">
                  {a.submissions}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card teacher-chart-card">
          <h2 className="section-title">Grading Progress</h2>
          <p className="section-subtitle">
            Distribution of graded vs pending
          </p>

          <div className="grading-progress-wrapper">
            <div className="grading-donut">
              <div
                className="grading-donut-fill"
                style={{
                  background: `conic-gradient(#22c55e ${gradedPercent}%, #facc15 ${gradedPercent}% 100%)`,
                }}
              />
              <div className="grading-donut-center">
                <p className="grading-donut-number">{gradedPercent}%</p>
                <p className="grading-donut-label">Graded</p>
              </div>
            </div>
            <div className="grading-legend">
              <div className="grading-legend-item">
                <span className="legend-dot graded-dot" />
                <span>Graded: {totalGraded}</span>
              </div>
              <div className="grading-legend-item">
                <span className="legend-dot pending-dot" />
                <span>Pending: {pendingGrading}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assignments list */}
      <section className="section-card teacher-assign-section">
        <h2 className="section-title">My Assignments</h2>
        <p className="section-subtitle">Manage and grade your assignments</p>

        <div className="teacher-assign-list">
          {teacherAssignments.map((a) => (
            <div key={a.id} className="teacher-assign-row">
              <div>
                <div className="teacher-assign-row-top">
                  <h3>{a.title}</h3>
                  <span className="badge badge-muted">{a.subject}</span>
                </div>
                <p className="assignment-meta">
                  Due: {a.due} • {a.points} points •{" "}
                  {a.submissions} submission{a.submissions !== 1 ? "s" : ""} (
                  {a.graded} graded)
                </p>
              </div>
              <div className="teacher-assign-actions">
                <button
                  className="primary-btn small"
                  type="button"
                  onClick={() => {
                    alert("In a real app this would open the grading view.");
                  }}
                >
                  Grade
                </button>
                <button
                  className="secondary-btn small teacher-delete-btn"
                  type="button"
                  onClick={() => {
                    alert("Delete is disabled in this demo.");
                  }}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer-text">
        © 2025 EduAssign. Assignment Management System.
      </footer>
    </main>
  );
}
