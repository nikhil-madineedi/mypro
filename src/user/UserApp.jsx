import React, { useEffect, useState } from "react";
import UserDashboard from "./UserDashboard";
import UserProjects from "./UserProjects";
import UserPerformance from "./UserPerformance";
import UserReminders from "./UserReminders";
import UserWorkLogs from "./UserWorkLogs";
import Settings from "../settings";

const UserApp = ({ user, onLogout }) => {
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem("user.currentPage") || "dashboard";
  });

  useEffect(() => {
    localStorage.setItem("user.currentPage", currentPage);
  }, [currentPage]);

  const goHome = () => setCurrentPage("dashboard");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("user.currentPage");
    if (onLogout) onLogout();
  };

  return (
    <>
      {currentPage === "dashboard" && (
        <UserDashboard
          userName={user?.name || "User"}
          userUniversity="KL University"
          onHomeClick={goHome}
          onLogout={handleLogout}
          onSettingsClick={() => setCurrentPage("settings")}
          onProjectsClick={() => setCurrentPage("projects")}
          onPerformanceClick={() => setCurrentPage("performance")}
          onWorkLogsClick={() => setCurrentPage("worklogs")}
          onRemindersClick={() => setCurrentPage("reminders")}
        />
      )}

      {currentPage === "projects" && <UserProjects onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />}

      {currentPage === "performance" && <UserPerformance onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />}

      {currentPage === "worklogs" && <UserWorkLogs onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />}

      {currentPage === "reminders" && <UserReminders onHomeClick={goHome} onLogout={handleLogout} onSettingsClick={() => setCurrentPage("settings")} />}

      {currentPage === "settings" && <Settings onHomeClick={goHome} onLogout={handleLogout} />}
    </>
  );
};

export default UserApp;
