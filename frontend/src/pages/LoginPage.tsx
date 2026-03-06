import { Link } from "react-router-dom";

export function LoginPage() {
  return (
    <div className="page page-centered">
      <div className="card form-card">
        <h1>Login</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: call backend /api/auth/login
          }}
        >
          <label>
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" placeholder="••••••••" required />
          </label>
          <button className="btn primary" type="submit">
            Login
          </button>
        </form>
        <p className="muted">
          New user? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

