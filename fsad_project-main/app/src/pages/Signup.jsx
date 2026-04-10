import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const navigate = useNavigate();

  const [role, setRole] = useState("teacher"); // "teacher" | "student"
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const onChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // No real auth (as you asked). Just show success and go to login page.
    alert(`Account created as ${role}. Please login.`);
    navigate("/");
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        <div className="signup-card">
          <h1 className="signup-title">Create Account</h1>

          <div className="role-toggle" role="tablist" aria-label="Select role">
            <button
              type="button"
              className={`role-btn ${role === "teacher" ? "active" : ""}`}
              onClick={() => setRole("teacher")}
            >
              Teacher
            </button>
            <button
              type="button"
              className={`role-btn ${role === "student" ? "active" : ""}`}
              onClick={() => setRole("student")}
            >
              Student
            </button>
          </div>

          <form className="signup-form" onSubmit={onSubmit}>
            <input
              className="signup-input"
              placeholder="First Name"
              name="firstName"
              value={form.firstName}
              onChange={onChange}
              required
            />
            <input
              className="signup-input"
              placeholder="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={onChange}
              required
            />
            <input
              className="signup-input"
              placeholder="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
            />
            <input
              className="signup-input"
              placeholder="Mobile Number"
              name="mobile"
              value={form.mobile}
              onChange={onChange}
              required
            />
            <input
              className="signup-input"
              placeholder="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              required
            />
            <input
              className="signup-input"
              placeholder="Confirm Password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={onChange}
              required
            />

            <button className="signup-submit" type="submit">
              Sign Up
            </button>
          </form>

          <p className="signup-footer">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}