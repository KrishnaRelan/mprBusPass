import { Link } from "react-router-dom";

type PassTypeItem = {
  id: string;
  name: string;
  durationDays: number;
  basePrice: number;
};

const demoPassTypes: PassTypeItem[] = [
  { id: "p1", name: "Monthly Pass", durationDays: 30, basePrice: 1000 },
  { id: "p2", name: "Quarterly Pass", durationDays: 90, basePrice: 2700 },
];

export function BuyPassPage() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="link" to="/dashboard">
            ← Dashboard
          </Link>
          <h1 className="page-title">Buy Bus Pass</h1>
        </div>
      </header>

      <main className="container">
        <section className="grid-2">
          <div className="card">
            <h2>1) Select route</h2>
            <p className="muted">
              Later, routes will be loaded from backend. For now, select from
              demo options.
            </p>
            <label>
              Route
              <select>
                <option value="r1">R-101 CityCenter → University</option>
                <option value="r2">R-205 Station → Airport</option>
              </select>
            </label>
            <label>
              Start date
              <input type="date" />
            </label>
          </div>

          <div className="card">
            <h2>2) Select pass type</h2>
            <div className="list tight">
              {demoPassTypes.map((p) => (
                <div className="list-row slim" key={p.id}>
                  <div>
                    <div className="row-title">{p.name}</div>
                    <div className="muted">
                      Validity: {p.durationDays} days • Base price: ₹{p.basePrice}
                    </div>
                  </div>
                  <button className="btn secondary" type="button">
                    Choose
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card">
          <h2>3) Confirm</h2>
          <p className="muted">
            Payment is not implemented (as per project scope). On confirmation,
            the backend will generate your digital pass and QR code.
          </p>
          <button className="btn primary" type="button">
            Confirm & Generate Pass
          </button>
          <div className="hint">
            After backend wiring, you will be redirected to the created pass
            page.
          </div>
        </section>
      </main>
    </div>
  );
}

