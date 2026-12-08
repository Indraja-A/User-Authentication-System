import { useState } from "react";

const API = "http://localhost:5000/api/auth";

export default function Login({ onSwitch, onLogin, notice }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(notice || "");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const response = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed.");
      localStorage.setItem("authToken", data.token);
      onLogin(data.user);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page">
      <section className="panel">
        <div className="logo">✓</div>
        <p className="eyebrow">SECURE ACCESS</p>
        <h1>Welcome back</h1>
        <p className="muted">Log in to continue to your account.</p>
        <form onSubmit={submit}>
          <label>Email address
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required />
          </label>
          <button className="primary" disabled={busy}>{busy ? "Please wait..." : "Login"}</button>
        </form>
        {message && <p className="message error" role="status">{message}</p>}
        <p className="switch-text">New here? <button className="text-button" onClick={onSwitch}>Create an account</button></p>
      </section>
      <p className="footer">User Authentication System · React + Node.js + MongoDB</p>
    </main>
  );
}
