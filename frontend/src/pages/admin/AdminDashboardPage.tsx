import { Link } from "react-router-dom";

export function AdminDashboardPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/dashboard">
            ← User Dashboard
          </Link>
          <h1 className="page-title">Admin</h1>
        </div>
        <div className="topbar-actions">
          <Link className="btn secondary" to="/admin/routes">
            Manage Routes
          </Link>
          <Link className="btn secondary" to="/admin/pass-types">
            Manage Pass Types
          </Link>
        </div>
      </header>

      <main className="container">
        <section className="grid-2">
          <div className="card">
            <h2>Passes</h2>
            <p className="muted">
              View and search passes by ID, route and user once backend is
              connected.
            </p>
          </div>
          <div className="card">
            <h2>Configuration</h2>
            <p className="muted">
              Configure student discount percent and fare settings in backend
              env later.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

