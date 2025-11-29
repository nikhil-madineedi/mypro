// src/user/UserReminders.jsx
import React, { useState, useEffect } from "react";

const UserReminders = ({
  onHomeClick,
  onLogout,
  onSettingsClick,
  userName,
  userUniversity,
}) => {
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState("");

  // load from localStorage (with samples if empty)
  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("reminders") || "[]");
    if (existing.length === 0) {
      const samples = [
        { id: 1, text: "Submit AI project draft", date: "2025-11-10" },
        { id: 2, text: "Team meeting with mentor", date: "2025-11-08" },
        { id: 3, text: "Backup research data", date: "2025-11-12" },
      ];
      localStorage.setItem("reminders", JSON.stringify(samples));
      setReminders(samples);
    } else {
      setReminders(existing);
    }
  }, []);

  const handleAdd = () => {
    if (!newReminder.trim()) return;
    const newItem = {
      id: Date.now(),
      text: newReminder.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    const updated = [...reminders, newItem];
    setReminders(updated);
    localStorage.setItem("reminders", JSON.stringify(updated));
    setNewReminder("");
  };

  const handleDelete = (id) => {
    const updated = reminders.filter((r) => r.id !== id);
    setReminders(updated);
    localStorage.setItem("reminders", JSON.stringify(updated));
  };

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
      <header style={styles.header}>
        {/* Left logo */}
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>
            ⚡
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>synergy dashboard</div>
          </div>
        </div>

        {/* Right profile + actions */}
        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role="button"
            tabIndex={0}
            title="Open settings"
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

      <main style={styles.main}>
        <h2 style={styles.title}>Reminders</h2>

        <div style={styles.inputRow}>
          <input
            type="text"
            placeholder="Enter a reminder..."
            value={newReminder}
            onChange={(e) => setNewReminder(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleAdd} style={styles.addButton}>
            ➕ Add
          </button>
        </div>

        <ul style={styles.list}>
          {reminders.map((r) => (
            <li key={r.id} style={styles.item}>
              <span>
                🗓 {r.date} — {r.text}
              </span>
              <button
                onClick={() => handleDelete(r.id)}
                style={styles.deleteButton}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>

        {reminders.length === 0 && (
          <p style={{ color: "#777" }}>No reminders yet.</p>
        )}
      </main>
    </div>
  );
};

export default UserReminders;

const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f4f6f9",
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
  brandTitle: { fontWeight: 700, fontSize: 18, textTransform: "lowercase" },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  profile: { display: "flex", alignItems: "center", gap: 12 },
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
    fontSize: 14,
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
    textTransform: "lowercase",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  main: { padding: "28px 44px" },
  title: { fontSize: "1.8em", color: "#333", marginBottom: "20px" },

  inputRow: { display: "flex", gap: "10px", marginBottom: "20px" },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #e6e6e6",
    borderRadius: "8px",
  },
  addButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 700,
  },

  list: { listStyle: "none", padding: 0 },
  item: {
    backgroundColor: "#fff",
    marginBottom: "10px",
    padding: "10px 15px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
  },
};
