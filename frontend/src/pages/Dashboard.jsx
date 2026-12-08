export default function Dashboard({ user, onLogout }) {
  return (
    <main className="page">
      <section className="panel welcome">
        <div className="logo">✓</div>
        <p className="eyebrow">ACCOUNT DASHBOARD</p>
        <h1>Welcome, {user.name}!</h1>
        <p className="muted">You are successfully logged in.</p>
        <div className="user-detail">
          <span>Email address</span>
          <strong>{user.email}</strong>
        </div>
        <button className="primary" onClick={onLogout}>Logout</button>
      </section>
    </main>
  );
}
