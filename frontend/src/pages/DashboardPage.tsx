import { Link } from "react-router-dom";

export function DashboardPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <h1 className="brand">Bus Pass</h1>
        </div>
        <nav className="topbar-actions">
          <Link className="btn secondary" to="/routes">
            Routes
          </Link>
          <Link className="btn secondary" to="/my-passes">
            My Passes
          </Link>
          <Link className="btn primary" to="/buy-pass">
            Buy Pass
          </Link>
        </nav>
      </header>

      <main className="container">
        <section className="card">
          <h2>Welcome</h2>
          <p className="muted">
            This is your dashboard. After backend is connected, you will see
            your active pass details and expiry reminders here.
          </p>
        </section>

        <section className="grid-2">
          <div className="card">
            <h3>Buy a new pass</h3>
            <p className="muted">
              Choose a route, select pass duration and confirm to generate a
              digital QR pass.
            </p>
            <Link className="btn primary" to="/buy-pass">
              Buy Pass
            </Link>
          </div>

          <div className="card">
            <h3>Renew / Cancel</h3>
            <p className="muted">
              Manage your existing passes and renew before they expire.
            </p>
            <Link className="btn secondary" to="/my-passes">
              Go to My Passes
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

