import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

const API = "http://localhost:5000/api/auth";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) return;
    fetch(`${API}/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Session expired");
        setUser(data.user);
      })
      .catch(() => localStorage.removeItem("authToken"));
  }, []);

  function logout() {
    localStorage.removeItem("authToken");
    setUser(null);
    setPage("login");
    setNotice("You have been logged out.");
  }

  if (user) return <Dashboard user={user} onLogout={logout} />;
  if (page === "register") {
    return <Register onSwitch={() => { setPage("login"); setNotice(""); }} onMessage={setNotice} notice={notice} />;
  }
  return <Login onSwitch={() => { setPage("register"); setNotice(""); }} onLogin={setUser} notice={notice} />;
}
