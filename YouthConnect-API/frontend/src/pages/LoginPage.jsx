import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(form.username, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-screen">
      <div className="page-kicker">Authorized access</div>
      <h1>Enter the employment control room.</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="alert">{error}</div>}
        <label>
          Username
          <input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} required />
        </label>
        <label>
          Password
          <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        </label>
        <button className="primary-button" type="submit" disabled={busy}>
          {busy ? "Signing in..." : "Login"}
        </button>
      </form>
      <p className="muted">
        New operator? <Link to="/register">Create an account</Link>
      </p>
    </section>
  );
}
