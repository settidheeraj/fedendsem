import React from "react";
import { motion } from "framer-motion";

const upcomingAssignments = [
  {
    title: "React Fundamentals Project",
    status: "Overdue",
    desc: "Build a todo app using React hooks and Context API",
    due: "Nov 15, 2025",
    points: 100,
  },
  {
    title: "State Management with Redux",
    status: "Overdue",
    desc: "Create an e-commerce cart using Redux",
    due: "Nov 20, 2025",
    points: 100,
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 14 },
  },
};

function DashboardCard({ title, value, hint }) {
  return (
    <motion.div
      className="card-metric"
      variants={cardVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{
        scale: 1.03,
        rotate: -0.3,
        transition: { type: "spring", stiffness: 200, damping: 10 },
      }}
    >
      <p className="metric-title">{title}</p>
      <p className="metric-value">{value}</p>
      <p className="metric-hint">{hint}</p>
    </motion.div>
  );
}

function GradeBar() {
  return (
    <>
      <div className="grade-bar">
        <div className="grade-bar-fill" style={{ width: "96%" }} />
      </div>
      <span className="metric-hint-text">96.0%</span>
    </>
  );
}

export default function StudentDashboard() {
  return (
    <main className="page-root">
      <motion.section
        className="page-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 90, damping: 12 }}
      >
        <div>
          <h1 className="page-title">Welcome back, dheerajnandan93! 👋</h1>
          <p className="page-subtitle">
            Here&apos;s what&apos;s happening with your assignments
          </p>
        </div>
      </motion.section>

      <section className="grid-4">
        <DashboardCard
          title="Total Assignments"
          value="3"
          hint="Available courses"
        />
        <DashboardCard title="Pending" value="2" hint="To be submitted" />
        <DashboardCard
          title="Average Grade"
          value="96.0%"
          hint={<GradeBar />}
        />
        <DashboardCard
          title="Graded"
          value="1"
          hint="Assignments graded"
        />
      </section>

      <motion.section
        className="section-card jelly-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
      >
        <h2 className="section-title">Upcoming Assignments</h2>
        <p className="section-subtitle">Assignments you need to complete</p>

        <div className="list-vertical">
          {upcomingAssignments.map((a, idx) => (
            <motion.div
              key={a.title}
              className="assignment-row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 14,
                delay: idx * 0.05,
              }}
              whileHover={{
                scale: 1.02,
                rotate: 0.4,
                translateX: 2,
                transition: { type: "spring", stiffness: 220, damping: 12 },
              }}
            >
              <div>
                <div className="assignment-row-top">
                  <h3>{a.title}</h3>
                  <span className="badge badge-danger">{a.status}</span>
                </div>
                <p className="assignment-desc">{a.desc}</p>
                <p className="assignment-meta">
                  📅 Due: {a.due} • 🏆 {a.points} points
                </p>
              </div>
              <button className="primary-btn small">Submit</button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <footer className="footer-text">
        © 2025 EduAssign. Assignment Management System.
      </footer>
    </main>
  );
}
