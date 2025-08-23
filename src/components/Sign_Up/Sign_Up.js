import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[0-9+\-\s()]{8,}$/;

export default function Sign_Up() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ role: "", name: "", phone: "", email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState("");

  const errors = useMemo(() => {
    const e = {};
    if (!form.role) e.role = "Please select a role.";
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!phoneRe.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (!emailRe.test(form.email)) e.email = "Enter a valid email address.";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters.";
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ role:true, name:true, phone:true, email:true, password:true });
    if (hasErrors) return;
    try {
      signup({
        ...form,
        address: "",
        age: "",
        bloodGroup: "",
        medicalRecords: ""
      });
      navigate("/appointments");
    } catch (err) {
      setError(err.message || "Sign-up failed.");
    }
  };

  return (
    <main style={{ padding: 24 }}>
      <h2>Sign Up</h2>
      {error && <div style={{ color: "#b91c1c" }}>{error}</div>}
      <form onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 12, maxWidth: 520 }}>
        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={form.role} onChange={onChange} onBlur={onBlur}>
          <option value="">Select your role</option>
          <option>Patient</option>
          <option>Doctor</option>
          <option>Staff</option>
        </select>
        {touched.role && errors.role && <small style={{ color: "#b91c1c" }}>{errors.role}</small>}

        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" value={form.name} onChange={onChange} onBlur={onBlur} />
        {touched.name && errors.name && <small style={{ color: "#b91c1c" }}>{errors.name}</small>}

        <label htmlFor="phone">Phone Number</label>
        <input id="phone" name="phone" value={form.phone} onChange={onChange} onBlur={onBlur} />
        {touched.phone && errors.phone && <small style={{ color: "#b91c1c" }}>{errors.phone}</small>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={onChange} onBlur={onBlur} />
        {touched.email && errors.email && <small style={{ color: "#b91c1c" }}>{errors.email}</small>}

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={form.password} onChange={onChange} onBlur={onBlur} />
        {touched.password && errors.password && <small style={{ color: "#b91c1c" }}>{errors.password}</small>}

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="submit" disabled={hasErrors}>Submit</button>
          <button type="reset" onClick={() => { setForm({ role:"", name:"", phone:"", email:"", password:"" }); setTouched({}); setError(""); }}>Reset</button>
        </div>
      </form>

      <p>Already have an account? <Link to="/login">Login here</Link></p>
    </main>
  );
}
