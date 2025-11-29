import React from "react";
import { motion } from "framer-motion";

const assignments = [
  {
    title: "React Fundamentals Project",
    status: "Overdue",
    subject: "Web Development",
    desc: "Build a todo app using React hooks and Context API",
    due: "Nov 15, 2025",
    points: 100,
    submitted: false,
  },
  {
    title: "State Management with Redux",
    status: "Overdue",
    subject: "Web Development",
    desc: "Create an e-commerce cart using Redux",
    due: "Nov 20, 2025",
    points: 100,
    submitted: false,
  },
  {
    title: "API Integration Assignment",
    status: "Submitted",
    subject: "Web Development",
    desc: "Fetch and display data from a public API",
    due: "Nov 10, 2025",
    points: 50,
    submitted: true,
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14,
      delay: i * 0.05,
    },
  }),
};

export default function StudentAssignments() {
  return (
    <main className="page-root">
      <motion.section
        className="page-header"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 12 }}
      >
        <div>
          <h1 className="page-title">All Assignments</h1>
          <p className="page-subtitle">Browse and manage your assignments</p>
        </div>
        <div className="assign-header-controls">
          <input
            className="search-input"
            placeholder="Search assignments..."
          />
          <button className="filter-btn">All Assignments ▾</button>
        </div>
      </motion.section>

      <section className="assign-grid">
        {assignments.map((a, index) => (
          <motion.article
            key={a.title}
            className="assign-card"
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            custom={index}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{
              scale: 1.03,
              rotate: -0.4,
              transition: { type: "spring", stiffness: 220, damping: 12 },
            }}
          >
            <div className="assign-card-top">
              <h2>{a.title}</h2>
              <span
                className={
                  a.status === "Submitted"
                    ? "badge badge-success"
                    : "badge badge-danger"
                }
              >
                {a.status}
              </span>
            </div>

            <span className="badge badge-muted">{a.subject}</span>
            <p className="assignment-desc">{a.desc}</p>
            <p className="assignment-meta">
              📅 Due: {a.due} • 🏆 {a.points} points
            </p>

            <button
              className={
                a.submitted
                  ? "secondary-btn full-width"
                  : "primary-btn full-width"
              }
            >
              {a.submitted ? "Submitted" : "View & Submit"}
            </button>
          </motion.article>
        ))}
      </section>

      <footer className="footer-text">
        © 2025 EduAssign. Assignment Management System.
      </footer>
    </main>
  );
}
