// src/App.jsx
import React, { useEffect, useState } from "react";
import Signin from "./auth/SignIn";   // must match Signin.jsx
import AdminApp from "./admin/AdminApp";
import UserApp from "./user/UserApp";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const raw = localStorage.getItem("currentUser");
    return raw ? JSON.parse(raw) : null;
  });

  // Sync app state with localStorage if changed from another tab
  useEffect(() => {
    function syncState() {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");

      const raw = localStorage.getItem("currentUser");
      setCurrentUser(raw ? JSON.parse(raw) : null);
    }

    window.addEventListener("storage", syncState);
    return () => window.removeEventListener("storage", syncState);
  }, []);

  // When signin/signup succeeds
  const handleLoginSuccess = (user) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));

    // Create default saved page
    if (user.role === "admin" && !localStorage.getItem("admin.currentPage")) {
      localStorage.setItem("admin.currentPage", "dashboard");
    }
    if (user.role !== "admin" && !localStorage.getItem("user.currentPage")) {
      localStorage.setItem("user.currentPage", "dashboard");
    }

    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("admin.currentPage");
    localStorage.removeItem("user.currentPage");

    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  // If not logged in → show Signin (Signin can switch to Signup internally)
  if (!isLoggedIn) {
    return <Signin onSuccess={handleLoginSuccess} />;
  }

  // Logged in → role based dashboard
  if (currentUser?.role === "admin") {
    return <AdminApp user={currentUser} onLogout={handleLogout} />;
  }

  return <UserApp user={currentUser} onLogout={handleLogout} />;
}

export default App;
