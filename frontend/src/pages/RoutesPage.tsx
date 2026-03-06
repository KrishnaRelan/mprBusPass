import { Link } from "react-router-dom";

type RouteItem = {
  _id: string;
  routeCode: string;
  origin: string;
  destination: string;
  via?: string;
};

const demoRoutes: RouteItem[] = [
  {
    _id: "r1",
    routeCode: "R-101",
    origin: "CityCenter",
    destination: "University",
    via: "MainRoad",
  },
  { _id: "r2", routeCode: "R-205", origin: "Station", destination: "Airport" },
];

export function RoutesPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/dashboard">
            ← Dashboard
          </Link>
          <h1 className="page-title">Routes</h1>
        </div>
        <div className="topbar-actions">
          <Link className="btn primary" to="/buy-pass">
            Buy Pass
          </Link>
        </div>
      </header>

      <main className="container">
        <div className="card">
          <h2>Search available routes</h2>
          <p className="muted">
            Backend integration will fetch real routes. For now, sample routes
            are shown.
          </p>
          <input className="search" placeholder="Search by origin/destination/route code" />
        </div>

        <div className="list">
          {demoRoutes.map((r) => (
            <div className="card list-row" key={r._id}>
              <div>
                <div className="row-title">
                  {r.routeCode} • {r.origin} → {r.destination}
                </div>
                <div className="muted">Via: {r.via ?? "—"}</div>
              </div>
              <Link className="btn secondary" to="/buy-pass">
                Select
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

