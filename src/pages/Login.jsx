import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async () => {
    if (!form.email || !form.password) {
      setError("Please enter email and password.");
      return;
    }
    setLoading(true);
    try {
      await API.post("/auth/login", form);
      nav("/tasks");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const pageStyle = {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    background: "linear-gradient(180deg,#0f1720 0%, #0b1220 100%)",
    color: "#fff",
  };

  const cardStyle = {
    width: 360,
    display: "grid",
    gap: 12,
    padding: 22,
    borderRadius: 12,
    background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
    boxShadow: "0 6px 24px rgba(2,6,23,0.6)",
  };

  const inputStyle = {
    marginTop: 6,
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "transparent",
    color: "#fff",
    outline: "none",
  };

  const btnStyle = {
    marginTop: 6,
    padding: "12px 16px",
    borderRadius: 8,
    border: "none",
    background: "linear-gradient(90deg,#06b6d4,#4f46e5)",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ margin: 0 }}>Welcome back</h2>
        {error && <div style={{ color: "#ffb4b4", fontSize: 13 }}>{error}</div>}

        <label style={{ display: "flex", flexDirection: "column", textAlign: "left", fontSize: 14 }}>
          Email
          <input name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" style={inputStyle} />
        </label>

        <label style={{ display: "flex", flexDirection: "column", textAlign: "left", fontSize: 14 }}>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Your password" style={inputStyle} />
        </label>

        <button onClick={submit} disabled={loading} style={{ ...btnStyle, opacity: loading ? 0.8 : 1 }}>
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <button type="button" onClick={() => nav("/register")} style={{ background: "transparent", border: "none", color: "#7dd3fc", cursor: "pointer" }}>
            Create account
          </button>
          <button type="button" onClick={() => alert('Forgot password flow')} style={{ background: "transparent", border: "none", color: "#94a3b8", cursor: "pointer" }}>
            Forgot?
          </button>
        </div>
      </div>
    </div>
  );
}