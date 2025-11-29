import React from "react";
import { motion } from "framer-motion";

const gradeData = [
  {
    subject: "Web Development",
    title: "React Fundamentals Project",
    score: 96,
    max: 100,
    feedback: "Great job! Clean component structure and state management.",
    status: "Graded",
  },
  {
    subject: "Web Development",
    title: "Redux State Management Task",
    score: 88,
    max: 100,
    feedback: "Good work. Improve reducer structure for clarity.",
    status: "Graded",
  },
  {
    subject: "Programming Basics",
    title: "C Programming Lab Assessment",
    score: 77,
    max: 100,
    feedback: "Good attempt. Improve edge-case handling and testing.",
    status: "Graded",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 12,
      delay: i * 0.05,
    },
  }),
};

export default function StudentGrades() {
  const overall = Math.round(
    gradeData.reduce((acc, g) => acc + g.score, 0) / gradeData.length
  );

  return (
    <main className="page-root">
      {/* Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="page-title">Your Grades</h1>
          <p className="page-subtitle">
            Track your performance across all subjects
          </p>
        </div>

        <div className="grade-overall-box">
          <p className="grade-overall-label">Overall Average</p>
          <p className="grade-overall-score">{overall}%</p>
        </div>
      </motion.section>

      {/* Grades Grid */}
      <section className="assign-grid">
        {gradeData.map((g, index) => (
          <motion.article
            key={index}
            className="assign-card grade-card"
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index}
            whileHover={{
              scale: 1.03,
              rotate: -0.4,
              transition: { type: "spring", stiffness: 220, damping: 12 },
            }}
          >
            {/* Title + Badge */}
            <div className="assign-card-top">
              <h2>{g.title}</h2>
              <span className="badge badge-success">{g.status}</span>
            </div>

            <span className="badge badge-muted">{g.subject}</span>

            {/* Grade Bar */}
            <div className="grade-bar grades-bar-lg">
              <div
                className="grade-bar-fill"
                style={{ width: `${(g.score / g.max) * 100}%` }}
              />
            </div>

            <p className="grade-score-text">
              Score: <strong>{g.score}</strong> / {g.max}
            </p>

            {/* Feedback */}
            <p className="assignment-desc feedback-text">{g.feedback}</p>
          </motion.article>
        ))}
      </section>

      <footer className="footer-text">
        © 2025 EduAssign. Assignment Management System.
      </footer>
    </main>
  );
}
