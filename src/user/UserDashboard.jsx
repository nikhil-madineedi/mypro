// src/user/UserDashboard.jsx
import React, { useState } from "react";

const UserDashboard = ({
  onLogout,
  onProjectsClick,
  onSettingsClick,
  onRemindersClick,
  onPerformanceClick,
  onWorkLogsClick,
  userName,
  userUniversity,
  onHomeClick,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
    "📅 Meeting scheduled with your mentor tomorrow",
    "✅ You completed 80% of your project tasks!",
  ];

  const toggleNotifications = () => setShowNotifications((s) => !s);

  const displayName = userName || "User";

  return (
    <div style={styles.page}>
      {/* HEADER */}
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
          {/* Notifications */}
          <div style={{ position: "relative" }}>
            <button
              onClick={toggleNotifications}
              style={styles.bellButton}
              aria-label="notifications"
            >
              <span style={{ fontSize: 18 }}>🔔</span>
              <span style={styles.unreadDot} />
            </button>

            {showNotifications && (
              <div style={styles.notificationBox}>
                <h4 style={styles.notificationHeader}>Notifications</h4>
                {notifications.map((note, index) => (
                  <p key={index} style={styles.notificationItem}>
                    {note}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Profile */}
          <div style={styles.profile} onClick={onSettingsClick}>
            <div style={styles.avatar}>
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div style={styles.profileText}>
              <div style={styles.profileName}>{displayName}</div>
              <div style={styles.profileSubtitle}>
                {userUniversity || "KL University"}
              </div>
            </div>
          </div>

          {/* Home + Logout */}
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

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        <h1 style={styles.welcome}>welcome back 👋 {displayName}</h1>
        <p style={styles.description}>
          this is your personal dashboard — manage your work, track progress and
          stay updated.
        </p>

        <div style={styles.cardContainer}>
          <div style={styles.card} onClick={onProjectsClick}>
            <h3 style={styles.cardTitle}>📁 projects</h3>
            <p style={styles.cardText}>
              view and manage your ongoing projects.
            </p>
          </div>

          <div style={styles.card} onClick={onRemindersClick}>
            <h3 style={styles.cardTitle}>⏰ reminders</h3>
            <p style={styles.cardText}>set and view your daily reminders.</p>
          </div>

          <div style={styles.card} onClick={onPerformanceClick}>
            <h3 style={styles.cardTitle}>📊 performance</h3>
            <p style={styles.cardText}>check your progress and reports.</p>
          </div>

          <div style={styles.card} onClick={onWorkLogsClick}>
            <h3 style={styles.cardTitle}>📝 worklogs</h3>
            <p style={styles.cardText}>
              record your daily tasks and activities.
            </p>
          </div>

          <div style={styles.card} onClick={onSettingsClick}>
            <h3 style={styles.cardTitle}>⚙ settings</h3>
            <p style={styles.cardText}>
              customize your profile and preferences.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;

const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#F5F7FA",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },

  header: {
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 30px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    zIndex: 50,
  },

  left: { display: "flex", alignItems: "center", gap: 14 },
  logoIcon: { fontSize: 20 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18, color: "#1A1A1A" },

  right: { display: "flex", alignItems: "center", gap: 20, marginLeft: "auto" },

  bellButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 8,
    borderRadius: 8,
    position: "relative",
  },

  unreadDot: {
    position: "absolute",
    right: 5,
    top: 5,
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#FFB020",
  },

  notificationBox: {
    position: "absolute",
    top: 40,
    right: -6,
    backgroundColor: "#fff",
    borderRadius: 10,
    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
    width: 300,
    padding: 12,
    zIndex: 100,
  },
  notificationHeader: {
    margin: 0,
    marginBottom: 6,
    fontSize: 14,
    fontWeight: 700,
  },
  notificationItem: {
    margin: 0,
    marginBottom: 4,
    fontSize: 13,
    color: "#4b5563",
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: "50%",
    background: "#0056D2",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 14,
  },

  profileText: { display: "flex", flexDirection: "column" },
  profileName: { fontWeight: 700, fontSize: 14, color: "#1A1A1A" },
  profileSubtitle: { fontSize: 12, color: "#5A6470" },

  actionPills: { display: "flex", gap: 10 },
  pill: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },

  homePill: { background: "#5A6A7A", color: "white" },
  logoutPill: { background: "#D64545", color: "white" },

  main: { padding: "40px 60px" },

  welcome: { fontSize: "2em", color: "#1A1A1A", marginBottom: 10 },
  description: { color: "#5A6470", marginBottom: 40 },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 35,
  },

  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 14,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "0.3s",
    cursor: "pointer",
  },

  cardTitle: {
    marginBottom: 10,
    fontSize: "1.2em",
    color: "#0056D2",
    fontWeight: 600,
  },

  cardText: { color: "#444" },
};
