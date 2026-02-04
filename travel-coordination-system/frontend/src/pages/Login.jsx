import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { endpoints } from "../api/endpoints";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const { loginWithToken } = useAuth();
  const nav = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // ✅ message after register redirect
    const success = location?.state?.success;
    if (success) setMsg(success);
    // eslint-disable-next-line
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    if (loading) return;

    setMsg("");
    setLoading(true);

    try {
      const res = await axios.post(endpoints.auth.login, {
        email: email.trim().toLowerCase(),
        password
      });

      loginWithToken(res.data.token);
      nav("/");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  function googleLogin() {
    if (loading) return;
    window.location.href = endpoints.auth.google;
  }

  const isError = msg && !msg.toLowerCase().includes("account created");

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtitle">Login to continue.</p>

        {msg && <div className={`alert${isError ? " error" : ""}`}>{msg}</div>}

        <form onSubmit={onSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              disabled={loading}
              required
            />
          </div>

          <button className="btn primary full" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="divider">OR</div>

   

        <p className="muted" style={{ marginTop: 12 }}>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
