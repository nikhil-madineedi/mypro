import React, { useEffect, useState } from "react";
import AdminDashboard from "./AdminDashboard";
import AdminPerformance from "./AdminPerformance";
import AdminWorkLogs from "./AdminWorkLogs";
import AdminProjects from "./AdminProjects";
import Settings from "../settings";

const AdminApp = ({ user, onLogout }) => {
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem("admin.currentPage") || "dashboard";
  });

  useEffect(() => {
    localStorage.setItem("admin.currentPage", currentPage);
  }, [currentPage]);

  const goHome = () => setCurrentPage("dashboard");

  const handleLogout = () => {
    // clear login + admin page
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("admin.currentPage");
    if (onLogout) onLogout();
  };

  return (
    <>
      {currentPage === "dashboard" && (
        <AdminDashboard
          onPerformanceClick={() => setCurrentPage("performance")}
          onSettingsClick={() => setCurrentPage("settings")}
          onWorkLogsClick={() => setCurrentPage("worklogs")}
          onProjectsClick={() => setCurrentPage("projects")}
          onHomeClick={goHome}
          onLogout={handleLogout}
          userName={user?.name || "Admin"}
          userUniversity="KL University"
        />
      )}

      {currentPage === "performance" && (
        <AdminPerformance onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />
      )}

      {currentPage === "worklogs" && (
        <AdminWorkLogs onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />
      )}

      {currentPage === "projects" && (
        <AdminProjects onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />
      )}

      {currentPage === "settings" && <Settings onHomeClick={goHome} onLogout={handleLogout} />}
    </>
  );
};

export default AdminApp;
