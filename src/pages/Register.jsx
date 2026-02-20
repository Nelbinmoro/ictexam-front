import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError("Please fill out all fields.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }
    setError("");
    return true;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      nav("/login");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Registration failed");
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
    width: 420,
    display: "grid",
    gap: 12,
    padding: 24,
    borderRadius: 12,
    background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
    boxShadow: "0 6px 24px rgba(2,6,23,0.6)",
  };

  const labelStyle = { display: "flex", flexDirection: "column", textAlign: "left", fontSize: 14 };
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
    background: "linear-gradient(90deg,#4f46e5,#06b6d4)",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0 }}>Create account</h2>
        </div>

        {error && <div style={{ color: "#ffb4b4", fontSize: 13 }}>{error}</div>}

        <label style={labelStyle}>
          Name
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" style={inputStyle} />
        </label>

        <label style={labelStyle}>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" style={inputStyle} />
        </label>

        <label style={labelStyle}>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Create a password" style={inputStyle} />
        </label>

        <label style={labelStyle}>
          Confirm Password
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" style={inputStyle} />
        </label>

        <button onClick={submit} disabled={loading} style={{ ...btnStyle, opacity: loading ? 0.7 : 1 }}>
          {loading ? "Registering..." : "Create account"}
        </button>

        <div style={{ textAlign: "center", marginTop: 8 }}>
          <button type="button" onClick={() => nav("/login")} style={{ background: "transparent", border: "none", color: "#7dd3fc", cursor: "pointer" }}>
            Already have an account? Login
          </button>
        </div>
      </div>
    </div>
  );
}