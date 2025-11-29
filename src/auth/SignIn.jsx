// src/auth/SignIn.jsx
import React, { useState } from "react";
import SignUp from "./SignUp"; // ensure file is SignUp.jsx

// demo users
const USERS = [
  { name: "Admin", email: "admin@gmail.com", password: "admin@123", role: "admin" },
  { name: "Nikhil", email: "nikhil@gmail.com", password: "nikhil@123", role: "user" },
  { name: "Surya", email: "surya@gmail.com", password: "surya@123", role: "user" },
  { name: "Rakshith", email: "rakshith@gmail.com", password: "rakshith@123", role: "user" },
];

function SignIn({ onSuccess }) {
  const [page, setPage] = useState("signin"); // "signin" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [pendingUser, setPendingUser] = useState(null);

  const handleSignin = (e) => {
    e.preventDefault();
    const trimmedEmail = (email || "").trim().toLowerCase();
    const trimmedPassword = (password || "").trim();
    const foundUser = USERS.find(
      (u) => u.email.toLowerCase() === trimmedEmail && u.password === trimmedPassword
    );
    if (!foundUser) {
      alert("❌ Invalid email or password");
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpCode(code);
    setPendingUser(foundUser);
    setShowOtp(true);
    setEnteredOtp("");
    alert("OTP is generated, please enter the code to verify!!");
  };

  const handleVerifyOtp = () => {
    if (!pendingUser) {
      alert("Something went wrong. Please try again.");
      setShowOtp(false);
      return;
    }
    if ((enteredOtp || "").trim() !== otpCode) {
      alert("❌ Wrong OTP");
      setEnteredOtp("");
      return;
    }
    const user = { name: pendingUser.name, email: pendingUser.email, role: pendingUser.role };
    if (onSuccess) onSuccess(user);
    // reset
    setEmail("");
    setPassword("");
    setShowOtp(false);
    setOtpCode("");
    setEnteredOtp("");
    setPendingUser(null);
  };

  if (page === "signup") {
    return <SignUp onSuccess={onSuccess} onGoToSignin={() => setPage("signin")} />;
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/login-access-protection-illustration-svg-download-png-4500319.png"
            alt="signin"
            style={styles.image}
          />
        </div>

        <div style={styles.right}>
          <h1 style={styles.logo}>synergy</h1>

          {!showOtp ? (
            <>
              <h2 style={styles.title}>sign in to your account</h2>
              <form onSubmit={handleSignin} style={styles.form}>
                <input
                  type="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.input}
                />
                <input
                  type="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={styles.input}
                />
                <button type="submit" style={styles.button}>Sign in</button>
              </form>

              <p style={styles.text}>
                don't have an account?{" "}
                <a href="#" onClick={(e) => { e.preventDefault(); setPage("signup"); }} style={styles.link}>
                  sign up
                </a>
              </p>
            </>
          ) : (
            <>
              <h2 style={styles.title}>enter verification code</h2>
              <h3 style={{ textAlign: "center", letterSpacing: "6px", marginBottom: 14 }}>🔐 {otpCode}</h3>

              <input
                type="text"
                maxLength={6}
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                style={styles.input}
              />

              <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
                <button onClick={handleVerifyOtp} style={styles.otpButton}>Verify</button>

                <button
                  onClick={() => { setShowOtp(false); setEnteredOtp(""); setOtpCode(""); setPendingUser(null); }}
                  style={{ ...styles.otpButton, background: "#6c757d" }}
                >
                  Back
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, Helvetica, sans-serif",
    background: "#f0f2f5",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  container: {
    display: "flex",
    background: "#fff",
    width: "90%",
    maxWidth: 1100,
    minHeight: 650,
    borderRadius: 15,
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg,#6a82fb,#fc5c7d)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: "85%", maxWidth: 400 },
  right: { flex: 1, padding: 60, display: "flex", flexDirection: "column", justifyContent: "center" },
  logo: { textAlign: "center", fontSize: "2em", marginBottom: 10 },
  title: { textAlign: "center", marginBottom: 20, textTransform: "lowercase" },
  form: { display: "flex", flexDirection: "column", gap: 15 },
  input: { padding: 14, border: "1px solid #ccc", borderRadius: 8, fontSize: "1.05em", outline: "none" },
  button: { padding: 14, borderRadius: 8, background: "#007bff", color: "#fff", border: "none", cursor: "pointer" },
  text: { textAlign: "center", marginTop: 22 },
  link: { color: "#007bff", textDecoration: "none" },
  otpButton: {
    padding: "16px 32px",
    fontSize: "1.15em",
    borderRadius: 8,
    border: "none",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
    minWidth: 150,
    fontWeight: "700",
  },
};

export default SignIn;
