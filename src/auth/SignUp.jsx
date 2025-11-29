// src/auth/SignUp.jsx
import React, { useState } from "react";

function SignUp({ onSuccess, onGoToSignin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const user = { name: name || "New User", email: email.trim(), role: "user" };
    alert("Account created (demo). You are now logged in.");
    if (onSuccess) onSuccess(user);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <img
          src ="https://cdni.iconscout.com/illustration/premium/thumb/login-access-protection-illustration-svg-download-png-4500319.png"
             alt="signup"
            style={styles.image}
          />
        </div>

        <div style={styles.right}>
          <h1 style={styles.logo}>synergy</h1>
          <h2 style={styles.title}>create your account</h2>

          <form onSubmit={submit} style={styles.form}>
            <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
            <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={styles.input} required />
            <button type="submit" style={styles.button}>Sign up</button>
          </form>

          <p style={styles.text}>
            already have an account?
            <a href="#" onClick={(e) => { e.preventDefault(); if (onGoToSignin) onGoToSignin(); }} style={styles.link}>
              {" "}sign in
            </a>
          </p>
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
  input: { padding: 14, border: "1px solid #ccc", borderRadius: 8, fontSize: "1.05em" },
  button: { padding: 14, borderRadius: 8, border: "none", background: "#007bff", color: "#fff", cursor: "pointer" },
  text: { marginTop: 22, textAlign: "center" },
  link: { color: "#007bff", textDecoration: "none" },
};

export default SignUp;
