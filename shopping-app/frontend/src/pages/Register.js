import { useState } from "react";
import axios from "axios";
import "../styles/Auth.css";

export default function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const register = async () => {
    setError("");
    setStatus("");
    setLoading(true);

    try {
      await axios.post("/api/users/register", data);
      setStatus("Registration successful! Redirecting to login...");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Error registering. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-left">
          <h1>Join VibeCart</h1>
          <p>Create your account and start shopping with the best deals and exclusive offers.</p>
          <ul className="auth-benefits">
            <li>Quick and secure registration</li>
            <li>Access exclusive deals</li>
            <li>Manage your orders easily</li>
            <li>Save your preferences</li>
          </ul>
        </div>

        <form className="auth-card" onSubmit={(e) => { e.preventDefault(); register(); }}>
          <div className="auth-header">
            <h2>Create Account</h2>
            <p>Sign up to get started</p>
          </div>

          {status && <div className="status-message">{status}</div>}
          {error && <div className="status-message status-error">{error}</div>}

          <div className="form-group">
            <label>Full Name</label>
            <input
              className="form-input"
              type="text"
              placeholder="Your full name"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              className="form-input"
              type="email"
              placeholder="you@email.com"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="Create a strong password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              disabled={loading}
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <div className="auth-footer">
            Already have an account? <a href="/login">Login here</a>
          </div>
        </form>
      </div>
    </div>
  );
}
