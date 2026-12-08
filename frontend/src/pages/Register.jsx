import { useState } from "react";

const API = "http://localhost:5000/api/auth";

export default function Register({ onSwitch, onMessage, notice }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(notice || "");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const response = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Registration failed.");
      onMessage(data.message);
      onSwitch();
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
        <p className="eyebrow">CREATE YOUR ACCOUNT</p>
        <h1>Create account</h1>
        <p className="muted">Register to get started.</p>
        <form onSubmit={submit}>
          <label>Full name
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" minLength="2" maxLength="60" required />
          </label>
          <label>Email address
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" minLength="8" autoComplete="new-password" required />
          </label>
          <p className="hint">Use at least 8 characters, including a letter and a number.</p>
          <button className="primary" disabled={busy}>{busy ? "Please wait..." : "Create account"}</button>
        </form>
        {message && <p className="message error" role="status">{message}</p>}
        <p className="switch-text">Already have an account? <button className="text-button" onClick={onSwitch}>Login</button></p>
      </section>
      <p className="footer">User Authentication System · React + Node.js + MongoDB</p>
    </main>
  );
}
