import { Link } from "react-router-dom";

export function AdminRoutesPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/admin">
            ← Admin
          </Link>
          <h1 className="page-title">Manage Routes</h1>
        </div>
      </header>

      <main className="container">
        <div className="card">
          <h2>Create Route</h2>
          <form
            className="grid-2"
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: POST /api/routes (admin only)
            }}
          >
            <label>
              Route Code
              <input placeholder="R-101" required />
            </label>
            <label>
              Origin
              <input placeholder="CityCenter" required />
            </label>
            <label>
              Destination
              <input placeholder="University" required />
            </label>
            <label>
              Via
              <input placeholder="MainRoad" />
            </label>
            <div className="row-actions">
              <button className="btn primary" type="submit">
                Save Route
              </button>
            </div>
          </form>
        </div>

        <div className="card">
          <h2>Routes List</h2>
          <p className="muted">Will load from backend later.</p>
          <div className="list tight">
            <div className="list-row slim">
              <div>
                <div className="row-title">R-101 • CityCenter → University</div>
                <div className="muted">Via: MainRoad</div>
              </div>
              <button className="btn secondary" type="button">
                Edit
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

