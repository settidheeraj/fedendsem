import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CreateAssignment() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Web Development");
  const [dueDate, setDueDate] = useState("");
  const [points, setPoints] = useState(100);
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    setLoading(true);

    // For this demo, we just show an alert & go back to dashboard
    setTimeout(() => {
      setLoading(false);
      alert("Assignment created (demo only, not saved to backend).");
      navigate("/teacher/dashboard");
    }, 700);
  };

  return (
    <main className="page-root">
      {/* Header */}
      <motion.section
        className="page-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="page-title">Create New Assignment</h1>
          <p className="page-subtitle">
            Set up a new assignment for your students
          </p>
        </div>
      </motion.section>

      <section className="create-assign-layout">
        {/* Left: form */}
        <motion.form
          className="section-card create-assign-form"
          onSubmit={handleCreate}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="form-grid-two">
            <label className="input-group">
              <span className="input-label">Title</span>
              <input
                className="input-control"
                type="text"
                placeholder="React Fundamentals Project"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label className="input-group">
              <span className="input-label">Subject</span>
              <select
                className="input-control"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option>Web Development</option>
                <option>Programming Basics</option>
                <option>Data Structures</option>
                <option>Computer Networks</option>
              </select>
            </label>
          </div>

          <div className="form-grid-two">
            <label className="input-group">
              <span className="input-label">Due Date</span>
              <input
                className="input-control"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </label>

            <label className="input-group">
              <span className="input-label">Points</span>
              <input
                className="input-control"
                type="number"
                min="0"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
              />
            </label>
          </div>

          <label className="input-group">
            <span className="input-label">Short Description</span>
            <input
              className="input-control"
              type="text"
              placeholder="Build a todo app using React hooks and Context API"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          <label className="input-group">
            <span className="input-label">Detailed Instructions</span>
            <textarea
              className="input-control textarea-control"
              rows={4}
              placeholder="Explain what students need to do, submission format, and any constraints..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </label>

          <div className="create-assign-footer">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => navigate("/teacher/dashboard")}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Creating..." : "Create Assignment"}
            </button>
          </div>
        </motion.form>

        {/* Right: side info card */}
        <motion.aside
          className="section-card create-assign-side"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="section-title">Assignment Tips</h2>
          <p className="section-subtitle">
            Make your assignment clear and structured
          </p>

          <ul className="tips-list">
            <li>Define a clear objective for the assignment.</li>
            <li>Specify input / output formats where needed.</li>
            <li>Include grading criteria or rubric details.</li>
            <li>Give realistic deadlines for students.</li>
          </ul>

          <div className="pill-row">
            <span className="pill">React</span>
            <span className="pill">JavaScript</span>
            <span className="pill">C Programming</span>
            <span className="pill">Data Structures</span>
          </div>

          <p className="side-note">
            This is a demo UI – assignments are not saved to a real database
            yet.
          </p>
        </motion.aside>
      </section>

      <footer className="footer-text">
        © 2025 EduAssign. Assignment Management System.
      </footer>
    </main>
  );
}
