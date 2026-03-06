import { Link } from "react-router-dom";

export function RegisterPage() {
  return (
    <div className="page page-centered">
      <div className="card form-card">
        <h1>Create Account</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: call backend /api/auth/register
          }}
        >
          <label>
            Full Name
            <input type="text" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input
              type="password"
              placeholder="Choose a strong password"
              required
            />
          </label>
          <label>
            Phone
            <input type="tel" placeholder="Mobile number" />
          </label>
          <label className="checkbox-row">
            <input type="checkbox" />
            <span>I am a student and want student discount</span>
          </label>
          <div className="two-column">
            <label>
              Institution Name
              <input type="text" placeholder="College / School name" />
            </label>
            <label>
              Student ID Number
              <input type="text" placeholder="ID on your card" />
            </label>
          </div>
          <button className="btn primary" type="submit">
            Register
          </button>
        </form>
        <p className="muted">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

