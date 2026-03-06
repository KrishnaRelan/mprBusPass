import { Link } from "react-router-dom";

export function AdminPassTypesPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/admin">
            ← Admin
          </Link>
          <h1 className="page-title">Manage Pass Types</h1>
        </div>
      </header>

      <main className="container">
        <div className="card">
          <h2>Create Pass Type</h2>
          <form
            className="grid-2"
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: POST /api/passtypes (admin only)
            }}
          >
            <label>
              Name
              <input placeholder="Monthly Pass" required />
            </label>
            <label>
              Duration (days)
              <input type="number" placeholder="30" required />
            </label>
            <label>
              Base price (₹)
              <input type="number" placeholder="1000" required />
            </label>
            <label className="checkbox-row">
              <input type="checkbox" />
              <span>Student-only pass</span>
            </label>
            <div className="row-actions">
              <button className="btn primary" type="submit">
                Save Pass Type
              </button>
            </div>
          </form>
        </div>

        <div className="card">
          <h2>Pass Types List</h2>
          <p className="muted">Will load from backend later.</p>
          <div className="list tight">
            <div className="list-row slim">
              <div>
                <div className="row-title">Monthly Pass</div>
                <div className="muted">30 days • ₹1000</div>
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

