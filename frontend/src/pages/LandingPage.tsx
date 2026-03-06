import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <div className="page page-centered">
      <header className="hero">
        <h1>Cloud Based Bus Pass System</h1>
        <p>
          Buy, renew and manage your bus passes online 24x7. No queues, no lost
          paper passes.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" to="/register">
            Get Started
          </Link>
          <Link className="btn secondary" to="/login">
            Login
          </Link>
        </div>
      </header>

      <section className="features-grid">
        <div className="card">
          <h2>Online Bus Pass</h2>
          <p>
            Apply for a new bus pass or renew an existing one from any device
            with internet access.
          </p>
        </div>
        <div className="card">
          <h2>Student Discount</h2>
          <p>
            Special discounted passes for students. Upload your institution
            details and save on daily travel.
          </p>
        </div>
        <div className="card">
          <h2>Digital QR Pass</h2>
          <p>
            Each pass has a unique QR code which acts as your identification on
            board instead of physical paper.
          </p>
        </div>
        <div className="card">
          <h2>Route & Schedule Info</h2>
          <p>
            Check route details and basic schedule information before buying a
            pass for any route.
          </p>
        </div>
      </section>

      <section className="info-section">
        <h2>How to renew / update your pass</h2>
        <ol>
          <li>Login to your account.</li>
          <li>Go to &quot;My Passes&quot; and choose the pass.</li>
          <li>Click &quot;Renew&quot; to extend validity or &quot;Update&quot; to change details.</li>
        </ol>
      </section>
    </div>
  );
}

