import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState("");

  const errors = useMemo(() => {
    const e = {};
    if (!emailRe.test(form.email)) e.email = "Enter a valid email address.";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters.";
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (hasErrors) return;
    try {
      login({ email: form.email, password: form.password });
      navigate("/appointments");
    } catch (err) {
      setError(err.message || "Invalid credentials.");
    }
  };

  return (
    <main style={{ padding: 24 }}>
      <h2>Login</h2>
      {error && <div style={{ color: "#b91c1c" }}>{error}</div>}
      <form onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" value={form.email} onChange={onChange} onBlur={onBlur} />
        {touched.email && errors.email && <small style={{ color: "#b91c1c" }}>{errors.email}</small>}

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={form.password} onChange={onChange} onBlur={onBlur} />
        {touched.password && errors.password && <small style={{ color: "#b91c1c" }}>{errors.password}</small>}

        <button type="submit" disabled={hasErrors}>Sign In</button>
      </form>
      <p>
        Don’t have an account? <Link to="/signup">Sign up</Link>
      </p>
    </main>
  );
}
