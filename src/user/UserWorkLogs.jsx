// src/user/UserWorkLogs.jsx
import React, { useEffect, useState } from "react";

const UserWorkLogs = ({
  onHomeClick,
  onLogout,
  onSettingsClick,
  userName,
  userUniversity,
}) => {
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    task: "",
    hours: "",
    notes: "",
  });

  // Load or create sample logs
  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("worklogs") || "[]");
    if (!Array.isArray(existing) || existing.length === 0) {
      const samples = [
        {
          id: 1,
          date: "2025-11-01",
          task: "Implemented AI-based report generator",
          hours: 4,
          notes: "Used Python and TensorFlow for model evaluation.",
        },
        {
          id: 2,
          date: "2025-11-03",
          task: "Team meeting with supervisor",
          hours: 2,
          notes: "Discussed progress and next milestones.",
        },
        {
          id: 3,
          date: "2025-11-05",
          task: "Frontend Integration",
          hours: 3,
          notes: "Integrated charts into dashboard UI.",
        },
      ];
      localStorage.setItem("worklogs", JSON.stringify(samples));
      setLogs(samples);
    } else {
      setLogs(existing);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddLog = () => {
    if (!formData.task.trim() || !formData.hours) return;

    const newLog = {
      ...formData,
      id: Date.now(),
      date: formData.date || new Date().toISOString().slice(0, 10),
    };

    const updated = [...logs, newLog];
    setLogs(updated);
    localStorage.setItem("worklogs", JSON.stringify(updated));
    setFormData({ date: "", task: "", hours: "", notes: "" });
  };

  // Profile click
  const handleProfileClick = () => {
    if (onSettingsClick) onSettingsClick();
  };

  const handleProfileKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProfileClick();
    }
  };

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>
            ⚡
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>Synergy Dashboard</div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role="button"
            tabIndex={0}
          >
            <div style={styles.avatar}>
              {typeof userName === "string" && userName.length > 0
                ? userName.charAt(0).toUpperCase()
                : "U"}
            </div>

            <div style={styles.profileText}>
              <div style={styles.profileName}>
                {typeof userName === "string" ? userName : "User"}
              </div>
              <div style={styles.profileSubtitle}>
                {userUniversity || "KL University"}
              </div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button
              onClick={onHomeClick}
              style={{ ...styles.pill, ...styles.homePill }}
            >
              home
            </button>
            <button
              onClick={onLogout}
              style={{ ...styles.pill, ...styles.logoutPill }}
            >
              logout
            </button>
          </div>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main style={styles.container}>
        <h1 style={styles.heading}>📝 your worklogs</h1>
        <p style={styles.subtext}>
          record your daily tasks and track how many hours you spend on each.
        </p>

        {/* Form */}
        <div style={styles.formContainer}>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="text"
            name="task"
            placeholder="Task"
            value={formData.task}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="number"
            name="hours"
            placeholder="Hours"
            value={formData.hours}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="text"
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            style={styles.input}
          />
          <button onClick={handleAddLog} style={styles.addButton}>
            ➕ Add Work Log
          </button>
        </div>

        {/* Logs table */}
        <div style={styles.logsContainer}>
          <h2 style={styles.subheading}>📅 Logged Entries</h2>
          {logs.length === 0 ? (
            <p>No work logs added yet.</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Task</th>
                  <th style={styles.th}>Hours</th>
                  <th style={styles.th}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} style={styles.tr}>
                    <td style={styles.td}>{log.date}</td>
                    <td style={styles.td}>{log.task}</td>
                    <td style={styles.td}>{log.hours}</td>
                    <td style={styles.td}>{log.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
};

export default UserWorkLogs;

/* -------------------- STYLES -------------------- */
const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 28px",
    boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
    gap: 20,
    position: "sticky",
    top: 0,
    zIndex: 50,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18 },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#ffcf9a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#4b2e05",
  },
  profileText: { display: "flex", flexDirection: "column", lineHeight: 1 },
  profileName: { fontWeight: 700, fontSize: 14 },
  profileSubtitle: { fontSize: 12, color: "#6c6f76" },

  actionPills: { display: "flex", gap: 10, alignItems: "center" },
  pill: {
    padding: "8px 14px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  container: {
    padding: "40px",
    maxWidth: 1100,
    margin: "0 auto",
    width: "100%",
  },
  heading: { fontSize: "2em", color: "#007bff" },
  subtext: { color: "#555", marginBottom: "20px" },

  formContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    flex: "1 1 180px",
  },
  addButton: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  logsContainer: { marginTop: "20px" },
  subheading: { color: "#333", marginBottom: "10px" },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  th: {
    textAlign: "left",
    padding: "10px 12px",
    borderBottom: "1px solid #eee",
    background: "#fafafa",
  },
  tr: { borderBottom: "1px solid #f1f1f1" },
  td: { padding: "10px 12px", verticalAlign: "top" },
};
