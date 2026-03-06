import { Link } from "react-router-dom";

type PassItem = {
  id: string;
  passNumber: string;
  routeLabel: string;
  status: "ACTIVE" | "EXPIRED" | "CANCELLED";
  endDateLabel: string;
};

const demoPasses: PassItem[] = [
  {
    id: "demo1",
    passNumber: "PASS-12345",
    routeLabel: "R-101 CityCenter → University",
    status: "ACTIVE",
    endDateLabel: "2026-04-05",
  },
];

export function MyPassesPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/dashboard">
            ← Dashboard
          </Link>
          <h1 className="page-title">My Passes</h1>
        </div>
        <div className="topbar-actions">
          <Link className="btn primary" to="/buy-pass">
            Buy Pass
          </Link>
        </div>
      </header>

      <main className="container">
        <div className="list">
          {demoPasses.map((p) => (
            <div className="card list-row" key={p.id}>
              <div>
                <div className="row-title">{p.passNumber}</div>
                <div className="muted">{p.routeLabel}</div>
                <div className="pill-row">
                  <span className={`pill ${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                  <span className="muted">Valid till: {p.endDateLabel}</span>
                </div>
              </div>
              <div className="row-actions">
                <Link className="btn secondary" to={`/passes/${p.id}`}>
                  View
                </Link>
                <button className="btn secondary" type="button">
                  Renew
                </button>
                <button className="btn danger" type="button">
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

