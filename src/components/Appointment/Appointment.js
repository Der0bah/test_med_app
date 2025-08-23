import React, { useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const phoneRe = /^[0-9+\-\s()]{8,}$/;

export default function Appointment() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    address: user?.address || "",
    phone: user?.phone || "",
    age: user?.age || "",
    bloodGroup: user?.bloodGroup || "",
    medicalRecords: user?.medicalRecords || ""
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.address.trim()) e.address = "Address is required.";
    if (!phoneRe.test(form.phone)) e.phone = "Enter a valid phone number.";
    const ageNum = Number(form.age);
    if (!ageNum || ageNum < 0 || ageNum > 120) e.age = "Enter a valid age (0–120).";
    if (!form.bloodGroup) e.bloodGroup = "Select blood group.";
    if (!form.medicalRecords.trim()) e.medicalRecords = "Medical records are required.";
    return e;
  }, [form]);

  const hasErrors = Object.keys(errors).length > 0;

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ name:true,address:true,phone:true,age:true,bloodGroup:true,medicalRecords:true });
    if (hasErrors) return;
    setSubmitted(true);
  };

  return (
    <main style={{ padding: 24 }}>
      <h2>Book Appointment</h2>
      {submitted ? (
        <div style={{ color: "#065f46" }}>Your appointment request has been submitted!</div>
      ) : (
        <form onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 12, maxWidth: 640 }}>
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" value={form.name} onChange={onChange} onBlur={onBlur}/>
          {touched.name && errors.name && <small style={{ color: "#b91c1c" }}>{errors.name}</small>}

          <label htmlFor="address">Address</label>
          <input id="address" name="address" value={form.address} onChange={onChange} onBlur={onBlur}/>
          {touched.address && errors.address && <small style={{ color: "#b91c1c" }}>{errors.address}</small>}

          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" value={form.phone} onChange={onChange} onBlur={onBlur}/>
          {touched.phone && errors.phone && <small style={{ color: "#b91c1c" }}>{errors.phone}</small>}

          <label htmlFor="age">Age</label>
          <input id="age" name="age" type="number" value={form.age} onChange={onChange} onBlur={onBlur}/>
          {touched.age && errors.age && <small style={{ color: "#b91c1c" }}>{errors.age}</small>}

          <label htmlFor="bloodGroup">Blood Group</label>
          <select id="bloodGroup" name="bloodGroup" value={form.bloodGroup} onChange={onChange} onBlur={onBlur}>
            <option value="">Select</option>
            <option>A+</option><option>A-</option>
            <option>B+</option><option>B-</option>
            <option>AB+</option><option>AB-</option>
            <option>O+</option><option>O-</option>
          </select>
          {touched.bloodGroup && errors.bloodGroup && <small style={{ color: "#b91c1c" }}>{errors.bloodGroup}</small>}

          <label htmlFor="medicalRecords">Existing Medical Records</label>
          <textarea id="medicalRecords" name="medicalRecords" rows="4" value={form.medicalRecords}
                    onChange={onChange} onBlur={onBlur}></textarea>
          {touched.medicalRecords && errors.medicalRecords && <small style={{ color: "#b91c1c" }}>{errors.medicalRecords}</small>}

          <button type="submit" disabled={hasErrors}>Submit</button>
        </form>
      )}
    </main>
  );
}
