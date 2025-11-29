import React, { useState } from "react";

const styles = {
  page: {
    fontFamily:
      "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial",
    background: "#f6f8fa",
    minHeight: "100vh",
    padding: 0,
    boxSizing: "border-box",
    margin: 0,
  },

  /* ---------------- header / nav ---------------- */
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 20px",          // compact horizontal padding like the photo
    background: "#ffffff",
    borderBottom: "1px solid #eef2f6", // thin bottom border like photo
    position: "sticky",
    top: 0,
    zIndex: 999,
    gap: 12,
    height: 64,                   // consistent height
  },

  left: { display: "flex", alignItems: "center", gap: 12 },
  logoIcon: { fontSize: 18, lineHeight: 1 },
  brandTitle: {
    fontWeight: 700,
    textTransform: "lowercase",
    fontSize: 16,
    letterSpacing: 0.2,
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },

  /* bell */
  bellWrap: { position: "relative", display: "flex", alignItems: "center" },
  bellButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 6,
    borderRadius: 8,
    fontSize: 18,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  bellDot: {
    position: "absolute",
    right: 4,
    top: 6,
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#f59e0b",
    boxShadow: "0 0 0 2px #fff",
  },

  /* profile section */
  profile: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },
  avatarWrap: { position: "relative", display: "flex", alignItems: "center" },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "#ffd9b3",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: 700,
    color: "#7a3b00",
    fontSize: 16,
  },
  avatarStatusDot: {
    position: "absolute",
    right: -2,
    top: -2,
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#f59e0b",
    border: "2px solid #fff",
  },
  profileNameWrap: {
    display: "flex",
    flexDirection: "column",
    lineHeight: 1,
  },
  profileName: { fontWeight: 700, fontSize: 13 },
  profileSubtitle: { fontSize: 12, color: "#6b7280", marginTop: 2 },

  /* pill buttons */
  pill: {
    padding: "8px 12px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
  },
  homePill: {
    background: "#6b7280", // grey pill
    color: "#fff",
  },
  logoutPill: {
    background: "#ef4444", // red pill
    color: "#fff",
  },

  /* ---------------- main content ---------------- */
  container: { maxWidth: 1100, margin: "12px auto", padding: "10px 20px" },
  heading: { fontSize: 22, marginBottom: 8 },
  subtext: { color: "#555", marginBottom: 20 },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: 12,
    marginBottom: 20,
  },
  card: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
  },
  cardTitle: { fontSize: 13, color: "#333", margin: 0 },
  cardValue: { fontSize: 20, fontWeight: 700, marginTop: 8 },

  goalSection: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  subheading: {
    fontSize: 17,
    marginBottom: 10,
  },
  input: {
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #e6e6e6",
    width: "100%",
    marginBottom: 8,
  },
  addButton: {
    padding: "8px 12px",
    borderRadius: 8,
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
  },

  progressSection: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 40,
  },
  progressBar: {
    height: 12,
    background: "#e9ecef",
    borderRadius: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg,#4f46e5,#06b6d4)",
    transition: "width 200ms ease",
  },
};

const AdminPerformance = ({ onHomeClick, onLogout, onSettingsClick }) => {
  const [stats, setStats] = useState({
    completedTasks: 12,
    activeProjects: 3,
    goalsAchieved: 4,
  });

  const [newGoal, setNewGoal] = useState("");
  const [progress, setProgress] = useState(60);
  const [goals, setGoals] = useState([]);

  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
  ];

  const handleAddGoal = () => {
    if (!newGoal.trim()) return alert("Please enter a goal!");
    setGoals([...goals, newGoal]);
    setStats({ ...stats, goalsAchieved: stats.goalsAchieved + 1 });
    setNewGoal("");
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span style={styles.logoIcon}>⚡</span>
          <div style={styles.brandTitle}>synergy dashboard</div>
        </div>

        <div style={styles.right}>
          {/* bell */}
          <div style={styles.bellWrap}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              style={styles.bellButton}
              aria-label="Notifications"
            >
              🔔
            </button>
            <span style={styles.bellDot} />

            {showNotifications && (
              <div
                style={{
                  position: "absolute",
                  top: 52,
                  right: 0,
                  background: "#fff",
                  padding: 10,
                  width: 280,
                  borderRadius: 8,
                  boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                }}
              >
                <strong style={{ color: "#007bff" }}>Notifications</strong>
                <div style={{ marginTop: 8 }}>
                  {notifications.map((n, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "8px 0",
                        borderBottom:
                          i < notifications.length - 1 ? "1px solid #f1f5f9" : "none",
                        fontSize: 13,
                      }}
                    >
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* profile */}
          <div style={styles.profile} onClick={onSettingsClick}>
            <div style={styles.avatarWrap}>
              <div style={styles.avatar}>M</div>
              <span style={styles.avatarStatusDot} />
            </div>

            <div style={styles.profileNameWrap}>
              <div style={styles.profileName}>Mentor</div>
              <div style={styles.profileSubtitle}>KL University</div>
            </div>
          </div>

          {/* pills */}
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
      </header>

      <main style={styles.container}>
        <h1 style={styles.heading}>📊 Admin Performance Dashboard</h1>
        <p style={styles.subtext}>Manage productivity, stats, and goals here.</p>

        <div style={styles.statsGrid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Completed Tasks</h3>
            <p style={styles.cardValue}>{stats.completedTasks}</p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Active Projects</h3>
            <p style={styles.cardValue}>{stats.activeProjects}</p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Goals Achieved</h3>
            <p style={styles.cardValue}>{stats.goalsAchieved}</p>
          </div>
        </div>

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
            + Add Goal
          </button>

          {goals.length > 0 && (
            <ul style={{ marginTop: 10 }}>
              {goals.map((g, i) => (
                <li key={i}>🎯 {g}</li>
              ))}
            </ul>
          )}
        </div>

        <div style={styles.progressSection}>
          <h2 style={styles.subheading}>Performance Progress</h2>
          <p>{progress}%</p>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            style={{ width: "100%" }}
          />

          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPerformance;
