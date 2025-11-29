import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "worklogs";

export default function AdminWorkLogs({
  onHomeClick,
  onLogout,
  onSettingsClick,
}) {
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    task: "",
    hours: "",
    notes: "",
  });

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // header state
  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
  ];

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!existing || existing.length === 0) {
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
      setLogs(samples);
    } else {
      const normalized = existing.map((l) => ({
        ...l,
        id: Number(l.id),
        hours: Number(l.hours),
      }));
      setLogs(normalized);
    }
  }, []);

  const persist = (next) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setLogs(next);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddLog = () => {
    if (!formData.task.trim()) {
      alert("Please enter a task name.");
      return;
    }
    if (!formData.hours || Number(formData.hours) <= 0) {
      alert("Please enter a valid hours value (> 0).");
      return;
    }
    const newLog = {
      id: Date.now(),
      date: formData.date || new Date().toISOString().slice(0, 10),
      task: formData.task.trim(),
      hours: Number(formData.hours),
      notes: formData.notes || "",
    };
    const updated = [...logs, newLog];
    persist(updated);
    setFormData({ date: "", task: "", hours: "", notes: "" });
    setSelectedIds(new Set());
  };

  const handleDeleteLog = (id) => {
    if (!confirm("Delete this entry?")) return;
    const updated = logs.filter((l) => l.id !== id);
    persist(updated);
    setSelectedIds((s) => {
      const copy = new Set(s);
      copy.delete(id);
      return copy;
    });
  };

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) {
      alert("Select at least one row to delete.");
      return;
    }
    if (!confirm(`Delete ${selectedIds.size} selected entries?`)) return;
    const updated = logs.filter((l) => !selectedIds.has(l.id));
    persist(updated);
    setSelectedIds(new Set());
  };

  const openEdit = (log) => {
    setEditing({ ...log });
  };
  const closeEdit = () => setEditing(null);

  const saveEdit = () => {
    if (!editing.task.trim()) {
      alert("Task must not be empty.");
      return;
    }
    if (!editing.hours || Number(editing.hours) <= 0) {
      alert("Hours must be > 0.");
      return;
    }
    const updated = logs.map((l) =>
      l.id === editing.id ? { ...editing, hours: Number(editing.hours) } : l
    );
    persist(updated);
    closeEdit();
  };

  const exportCSV = (rows) => {
    if (!rows || rows.length === 0) {
      alert("No rows to export.");
      return;
    }
    const header = ["Date", "Task", "Hours", "Notes"];
    const csv = [
      header.join(","),
      ...rows.map((r) =>
        [
          r.date,
          `"${String(r.task).replace(/"/g, '""')}"`,
          String(r.hours),
          `"${String(r.notes || "").replace(/"/g, '""')}"`,
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `worklogs_export_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visible = useMemo(() => {
    const filtered = logs.filter((l) => {
      if (fromDate && l.date < fromDate) return false;
      if (toDate && l.date > toDate) return false;
      if (
        search &&
        !l.task.toLowerCase().includes(search.toLowerCase()) &&
        !String(l.notes || "").toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (a.date === b.date) return 0;
      return sortAsc ? (a.date > b.date ? 1 : -1) : a.date > b.date ? -1 : 1;
    });

    return filtered;
  }, [logs, fromDate, toDate, search, sortAsc]);

  const totalHoursVisible = useMemo(
    () => visible.reduce((s, r) => s + Number(r.hours || 0), 0),
    [visible]
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  };

  const selectAllVisible = () => {
    if (visible.length === 0) return;
    const all = new Set(visible.map((r) => r.id));
    setSelectedIds(all);
  };

  const clearSelection = () => setSelectedIds(new Set());

  const rowIsSelected = (id) => selectedIds.has(id);

  return (
    <div style={styles.page}>
      {/* HEADER - updated to match the photo (flush top, compact, bell, avatar + pills) */}
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>
            ⚡
          </span>
          <div style={styles.brandTitle}>synergy dashboard</div>
        </div>

        <div style={styles.right}>
          {/* bell */}
          <div style={styles.bellWrap}>
            <button
              onClick={() => setShowNotifications((s) => !s)}
              style={styles.bellButton}
              aria-label="Notifications"
            >
              🔔
            </button>
            <span style={styles.bellDot} />
            {showNotifications && (
              <div style={styles.notificationsDropdown}>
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

          {/* action pills */}
          <div style={styles.actionPills}>
            <button onClick={onHomeClick} style={{ ...styles.pill, ...styles.homePill }}>
              home
            </button>
            <button onClick={onLogout} style={{ ...styles.pill, ...styles.logoutPill }}>
              logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main style={styles.container}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 12,
          }}
        >
          <div>
            <h1 style={styles.heading}>Admin Work Logs</h1>
            <p style={styles.subtext}>Track admin daily project activities</p>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ fontSize: 14, color: "#333" }}>
              Total hours (visible): <strong>{totalHoursVisible}</strong>
            </div>
            <button style={styles.exportBtn} onClick={() => exportCSV(visible)}>
              Export CSV
            </button>
            <button
              style={styles.bulkBtn}
              onClick={handleBulkDelete}
              disabled={selectedIds.size === 0}
            >
              Delete Selected ({selectedIds.size})
            </button>
          </div>
        </div>

        {/* FORM */}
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

        {/* FILTER ROW */}
        <div style={styles.filterRow}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={styles.filterLabel}>From</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={styles.filterInput}
            />

            <label style={styles.filterLabel}>To</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={styles.filterInput}
            />

            <button
              style={styles.smallBtn}
              onClick={() => {
                setFromDate("");
                setToDate("");
              }}
            >
              Clear
            </button>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              placeholder="Search task or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />

            <button style={styles.smallBtn} onClick={() => setSortAsc((s) => !s)}>
              {sortAsc ? "Sort: Old→New" : "Sort: New→Old"}
            </button>

            <button style={styles.smallBtn} onClick={selectAllVisible}>
              Select all visible
            </button>

            <button style={styles.smallBtn} onClick={clearSelection}>
              Clear selection
            </button>
          </div>
        </div>

        {/* LOGS TABLE */}
        <div style={styles.logsContainer}>
          <h2 style={styles.subheading}>📅 Logged Entries</h2>

          {visible.length === 0 ? (
            <p style={{ color: "#666" }}>No work logs found.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}></th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Task</th>
                    <th style={styles.th}>Hours</th>
                    <th style={styles.th}>Notes</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((log) => (
                    <tr key={log.id} style={styles.tr}>
                      <td style={styles.td}>
                        <input
                          type="checkbox"
                          checked={rowIsSelected(log.id)}
                          onChange={() => toggleSelect(log.id)}
                        />
                      </td>
                      <td style={styles.td}>{log.date}</td>
                      <td style={{ ...styles.td, maxWidth: 320 }}>{log.task}</td>
                      <td style={styles.td}>{log.hours}</td>
                      <td style={{ ...styles.td, maxWidth: 480 }}>{log.notes}</td>
                      <td style={styles.td}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button style={styles.editBtn} onClick={() => openEdit(log)}>
                            ✏️ Edit
                          </button>

                          <button
                            style={styles.deleteButton}
                            onClick={() => handleDeleteLog(log.id)}
                          >
                            ❌ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* EDIT MODAL */}
      {editing && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h3>Edit work log</h3>

            <div style={{ display: "grid", gap: 8 }}>
              <label>Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                style={styles.input}
              />

              <label>Task</label>
              <input
                type="text"
                value={editing.task}
                onChange={(e) => setEditing({ ...editing, task: e.target.value })}
                style={styles.input}
              />

              <label>Hours</label>
              <input
                type="number"
                value={editing.hours}
                onChange={(e) => setEditing({ ...editing, hours: e.target.value })}
                style={styles.input}
              />

              <label>Notes</label>
              <input
                type="text"
                value={editing.notes}
                onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
              <button style={styles.smallBtn} onClick={closeEdit}>
                Cancel
              </button>
              <button style={styles.addButton} onClick={saveEdit}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM */}
      {confirmDeleteId && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h3>Confirm delete</h3>
            <p>Are you sure you want to delete this entry?</p>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button style={styles.smallBtn} onClick={() => setConfirmDeleteId(null)}>
                Cancel
              </button>

              <button
                style={styles.deleteButton}
                onClick={() => {
                  handleDeleteLog(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- STYLES OBJECT ---------- */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fb",
    fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial",
    margin: 0,
  },

  /* header - flush to top, compact */
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 20px",
    background: "#fff",
    borderBottom: "1px solid #eef2f6",
    position: "sticky",
    top: 0,
    zIndex: 999,
    height: 64,
    gap: 12,
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  logoIcon: {
    fontSize: 18,
    lineHeight: 1,
  },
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
  notificationsDropdown: {
    position: "absolute",
    top: 52,
    right: 0,
    background: "#fff",
    padding: 10,
    width: 280,
    borderRadius: 8,
    boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
  },

  /* profile */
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

  /* pills */
  actionPills: { display: "flex", gap: 8 },
  pill: {
    padding: "8px 12px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
    textTransform: "lowercase",
  },
  homePill: { background: "#6b7280", color: "#fff" },
  logoutPill: { background: "#ef4444", color: "#fff" },

  /* main container */
  container: {
    maxWidth: 1100,
    margin: "18px auto",
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
  },

  heading: {
    fontSize: 22,
    margin: 0,
  },
  subtext: {
    marginTop: 4,
    fontSize: 13,
    color: "#666",
  },

  exportBtn: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 13,
    backgroundColor: "#e7f3ff",
  },
  bulkBtn: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 13,
    backgroundColor: "#ffe7e7",
  },

  formContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    gap: 10,
    marginTop: 20,
    marginBottom: 14,
  },

  input: {
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #d0d7de",
    fontSize: 14,
  },

  addButton: {
    padding: "8px 10px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  filterRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
    marginTop: 8,
    flexWrap: "wrap",
  },

  filterLabel: {
    fontSize: 13,
    color: "#555",
  },

  filterInput: {
    padding: "6px 8px",
    borderRadius: 8,
    border: "1px solid #d0d7de",
    fontSize: 13,
  },

  smallBtn: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 12,
    backgroundColor: "#f3f4f6",
  },

  searchInput: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid #d0d7de",
    fontSize: 13,
    minWidth: 200,
  },

  logsContainer: {
    marginTop: 8,
  },

  subheading: {
    fontSize: 18,
    marginBottom: 8,
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
  },

  th: {
    textAlign: "left",
    padding: "8px 10px",
    borderBottom: "1px solid #e1e4e8",
    backgroundColor: "#f9fafb",
  },

  tr: {
    borderBottom: "1px solid #f1f3f5",
  },

  td: {
    padding: "8px 10px",
    verticalAlign: "top",
    borderBottom: "1px solid #f3f4f6",
  },

  editBtn: {
    padding: "4px 8px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    fontSize: 12,
    backgroundColor: "#e3f2fd",
  },

  deleteButton: {
    padding: "4px 8px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    fontSize: 12,
    backgroundColor: "#ffebee",
    color: "#c62828",
  },

  modalBackdrop: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 50,
  },

  modal: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    minWidth: 320,
    maxWidth: 480,
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
};
