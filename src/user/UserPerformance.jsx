// src/user/UserPerformance.jsx
import React, { useState } from "react";

const UserPerformance = ({
  onHomeClick,
  onLogout,
  onSettingsClick,
  userName,
  userUniversity,
}) => {
  const [stats, setStats] = useState({
    completedTasks: 12,
    activeProjects: 3,
    goalsAchieved: 4,
  });

  const [newGoal, setNewGoal] = useState("");
  const [goals, setGoals] = useState([]);
  const [progress, setProgress] = useState(60);

  const handleAddGoal = () => {
    if (!newGoal.trim()) {
      alert("Please enter a goal before adding!");
      return;
    }
    setGoals((prev) => [...prev, newGoal.trim()]);
    setStats((prev) => ({
      ...prev,
      goalsAchieved: prev.goalsAchieved + 1,
    }));
    setNewGoal("");
  };

  const handleProgressChange = (e) => {
    const value = Number(e.target.value);
    setProgress(Number.isNaN(value) ? 0 : value);
  };

  const handleProfileClick = () => onSettingsClick && onSettingsClick();
  const handleProfileKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProfileClick();
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>
            ⚡
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>synergy dashboard</div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role={onSettingsClick ? "button" : undefined}
            tabIndex={onSettingsClick ? 0 : undefined}
            title={onSettingsClick ? "Open settings" : undefined}
          >
            <div style={styles.avatar}>
              {userName ? userName.charAt(0).toUpperCase() : "U"}
            </div>

            <div style={styles.profileText}>
              <div style={styles.profileName}>{userName || "User"}</div>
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

      {/* Main */}
      <main style={styles.container}>
        <h1 style={styles.heading}>📊 Performance Dashboard</h1>
        <p style={styles.subtext}>
          Track your productivity, project stats, and personal goals here.
        </p>

        {/* Stats cards */}
        <div style={styles.statsGrid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>✅ Completed Tasks</h3>
            <p style={styles.cardValue}>{stats.completedTasks}</p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🚀 Active Projects</h3>
            <p style={styles.cardValue}>{stats.activeProjects}</p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🎯 Goals Achieved</h3>
            <p style={styles.cardValue}>{stats.goalsAchieved}</p>
          </div>
        </div>

        {/* Goals */}
        <div style={styles.goalSection}>
          <h2 style={styles.subheading}>Set a New Goal</h2>
          <input
            type="text"
            placeholder="Enter your goal..."
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleAddGoal} style={styles.addButton}>
            ➕ Add Goal
          </button>

          {goals.length > 0 && (
            <div style={styles.goalList}>
              <h3 style={{ color: "#007bff" }}>Your Goals:</h3>
              <ul style={styles.list}>
                {goals.map((g, i) => (
                  <li key={i} style={styles.goalItem}>
                    🎯 {g}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Progress */}
        <div style={styles.progressSection}>
          <h2 style={styles.subheading}>Progress Overview</h2>
          <p>Overall Performance Progress: {progress}%</p>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            style={styles.slider}
          />

          <div style={styles.progressBar}>
            <div
              style={{ ...styles.progressFill, width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserPerformance;

const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f7f9fc",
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
    position: "sticky",
    top: 0,
    zIndex: 50,
  },
  left: { display: "flex", alignItems: "center", gap: 14 },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18, textTransform: "lowercase" },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  profile: { display: "flex", alignItems: "center", gap: 12, cursor: "pointer" },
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
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
  },
  profileText: { display: "flex", flexDirection: "column" },
  profileName: { fontWeight: 700, fontSize: 14 },
  profileSubtitle: { fontSize: 12, color: "#6c6f76" },

  actionPills: { display: "flex", gap: 10 },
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
  },

  heading: { fontSize: "2em", color: "#007bff" },
  subtext: { marginBottom: "30px", color: "#555" },

  statsGrid: { display: "flex", gap: 20, marginBottom: 40, flexWrap: "wrap" },

  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 10,
    flex: 1,
    minWidth: 200,
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },

  cardTitle: { marginBottom: 10 },
  cardValue: { fontSize: "1.8em", color: "#007bff", fontWeight: 700 },

  goalSection: { marginBottom: 40 },
  subheading: { marginBottom: 10 },

  input: {
    padding: 10,
    border: "1px solid #ccc",
    borderRadius: 6,
    width: "60%",
    marginRight: 10,
  },
  addButton: {
    padding: "10px 15px",
    background: "#28a745",
    color: "#fff",
    borderRadius: 6,
    cursor: "pointer",
  },

  goalList: { marginTop: 20 },
  list: { paddingLeft: 0, listStyle: "none" },
  goalItem: {
    marginBottom: 10,
    background: "#fff",
    padding: "10px 15px",
    borderRadius: 8,
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },

  progressSection: { marginBottom: 40 },
  slider: { width: "100%" },

  progressBar: {
    width: "100%",
    background: "#e0e0e0",
    height: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "#007bff",
    transition: "width 0.3s ease",
  },
};
