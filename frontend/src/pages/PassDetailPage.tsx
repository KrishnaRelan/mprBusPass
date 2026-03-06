import { Link, useParams } from "react-router-dom";

export function PassDetailPage() {
  const { id } = useParams();

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/my-passes">
            ← My Passes
          </Link>
          <h1 className="page-title">Pass Details</h1>
        </div>
      </header>

      <main className="container">
        <div className="card">
          <h2>Digital Pass</h2>
          <p className="muted">
            Pass ID: <strong>{id}</strong>
          </p>

          <div className="qr-box">
            <div className="qr-placeholder">QR will appear here</div>
          </div>

          <div className="kv">
            <div className="kv-row">
              <div className="kv-key">Route</div>
              <div className="kv-val">R-101 CityCenter → University</div>
            </div>
            <div className="kv-row">
              <div className="kv-key">Validity</div>
              <div className="kv-val">2026-03-06 to 2026-04-05</div>
            </div>
            <div className="kv-row">
              <div className="kv-key">Status</div>
              <div className="kv-val">
                <span className="pill active">ACTIVE</span>
              </div>
            </div>
            <div className="kv-row">
              <div className="kv-key">Student Discount</div>
              <div className="kv-val">30%</div>
            </div>
          </div>

          <div className="row-actions">
            <button className="btn secondary" type="button">
              Renew
            </button>
            <button className="btn danger" type="button">
              Cancel
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

