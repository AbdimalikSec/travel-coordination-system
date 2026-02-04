import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { endpoints } from "../api/endpoints";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const nameOk = useMemo(() => {
    const v = name.trim();
    if (v.length < 2) return false;
    // must contain at least one letter
    return /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(v);
  }, [name]);

  const phoneOk = useMemo(() => {
    const v = phone.trim();
    return /^\+?[0-9\s-]{7,20}$/.test(v);
  }, [phone]);

  const emailOk = useMemo(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }, [email]);

  const canSubmit = nameOk && phoneOk && emailOk && password.length >= 6 && !loading;

  async function onSubmit(e) {
    e.preventDefault();
    if (!canSubmit) {
      setMsg("Please fix the form fields.");
      return;
    }

    setMsg("");
    setLoading(true);

    try {
      await axios.post(endpoints.auth.register, {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password
      });

      nav("/login", { state: { success: "Account created ✅ Please login." } });
    } catch (e) {
      setMsg(e?.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create account</h2>
        <p className="auth-subtitle">Join and start exploring trips.</p>

        {msg && <div className="alert error">{msg}</div>}

        <form onSubmit={onSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              disabled={loading}
              required
              placeholder="Your name"
            />
            {!nameOk && name.trim().length > 0 && (
              <div className="muted" style={{ marginTop: 6 }}>
                Name must contain letters (not numbers only).
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
              required
              placeholder="you@example.com"
            />
            {!emailOk && email.trim().length > 0 && (
              <div className="muted" style={{ marginTop: 6 }}>
                Enter a valid email address.
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Phone number</label>
            <input
              type="tel"
              placeholder="+47 123 45 678"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              disabled={loading}
              required
              inputMode="tel"
            />
            {!phoneOk && phone.trim().length > 0 && (
              <div className="muted" style={{ marginTop: 6 }}>
                Phone must be 7–20 digits (spaces and + allowed).
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
              required
              placeholder="Min 6 characters"
            />
            {password.length > 0 && password.length < 6 && (
              <div className="muted" style={{ marginTop: 6 }}>
                Password must be at least 6 characters.
              </div>
            )}
          </div>

          <button className="btn primary full" disabled={!canSubmit}>
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="muted" style={{ marginTop: 12 }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
