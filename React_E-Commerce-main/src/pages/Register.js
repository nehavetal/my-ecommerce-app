import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Footer, Navbar } from "../components/Index";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios"; 

const ToggleButton = ({ active, label, onClick }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    onKeyDown={(e) => e.key === "Enter" && onClick()}
    style={{
      padding: "8px 16px",
      borderRadius: "12px",
      border: active ? "2px solid #7e33a6" : "1px solid #ccc",
      margin: "0 5px",
      cursor: "pointer",
      background: active ? "#e0d4f7" : "#fff",
      fontWeight: 600,
      userSelect: "none",
    }}
  >
    {label}
  </div>
);

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    cnfPassword: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showCnfPassword, setShowCnfPassword] = useState(false);

  useEffect(() => {
    if (location.state?.role) setRole(location.state.role);
    else setRole(location.pathname.includes("admin") ? "admin" : "user");
  }, [location.pathname, location.state]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const validatePassword = (password) =>
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(password);

  const validateForm = () => {
    const { name, username, email, password, cnfPassword } = formData;
    if (!name.trim() || !email.trim() || !password.trim() || !cnfPassword.trim())
      return "All fields are required.";
    if (role === "user" && !username.trim()) return "Username is required for user registration.";
    if (!/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email address.";
    if (password !== cnfPassword) return "Passwords do not match.";
    if (!validatePassword(password))
      return "Password must be at least 8 characters, include a number, an uppercase letter, and a special character.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setIsSubmitting(false);
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password.trim(),
      cnfPassword: formData.cnfPassword.trim(), // add this line
      role,
      ...(role === "user" && { username: formData.username.trim() }),
    };


    try {
      await axios.post("http://localhost:8080/user/save", payload, {
        withCredentials: true, 
      });

      setIsSubmitting(false);
      navigate(role === "admin" ? "/adminlogin" : "/login");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to register. Try again.");
      setIsSubmitting(false);
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #f9f3fb, #f1e5fc)",
      padding: "2rem",
    },
    card: {
      background: "#fff",
      width: "100%",
      maxWidth: "450px",
      borderRadius: "20px",
      padding: "2rem",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    },
    input: {
      borderRadius: "12px",
      padding: "12px",
      border: "1px solid #ddd",
      width: "100%",
      marginBottom: "1rem",
      outline: "none",
    },
    button: {
      fontSize: "1rem",
      fontWeight: "600",
      background: "linear-gradient(135deg, #7e33a6, #9b51e0)",
      border: "none",
      color: "#fff",
      padding: "12px",
      borderRadius: "12px",
      width: "100%",
      cursor: "pointer",
    },
    error: { color: "red", textAlign: "center", marginBottom: "1rem" },
    icon: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      cursor: "pointer",
      color: "#7e33a6",
    },
    toggleWrapper: { display: "flex", justifyContent: "center", marginBottom: "1rem" },
  };

  return (
    <>
      <Navbar />
      <main style={styles.container}>
        <section style={styles.card}>
          <h2 className="text-center mb-3 fw-bold text-dark">
            {role === "user" ? "User" : "Admin"} Register 👋
          </h2>

          <div style={styles.toggleWrapper}>
            <ToggleButton active={role === "user"} label="User" onClick={() => setRole("user")} />
            <ToggleButton active={role === "admin"} label="Admin" onClick={() => setRole("admin")} />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" style={styles.input} value={formData.name} onChange={handleChange} required />
            </div>

            {role === "user" && (
              <div>
                <label htmlFor="username">Username</label>
                <input type="text" id="username" style={styles.input} value={formData.username} onChange={handleChange} required />
              </div>
            )}

            <div>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" style={styles.input} value={formData.email} onChange={handleChange} required />
            </div>

            <div style={{ position: "relative" }}>
              <label htmlFor="password">Password</label>
              <input type={showPassword ? "text" : "password"} id="password" style={styles.input} value={formData.password} onChange={handleChange} required />
              <span style={styles.icon} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div style={{ position: "relative" }}>
              <label htmlFor="cnfPassword">Confirm Password</label>
              <input type={showCnfPassword ? "text" : "password"} id="cnfPassword" style={styles.input} value={formData.cnfPassword} onChange={handleChange} required />
              <span style={styles.icon} onClick={() => setShowCnfPassword(!showCnfPassword)}>
                {showCnfPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="text-center mb-3">
              <button type="submit" style={styles.button} disabled={isSubmitting}>
                {isSubmitting ? "Registering..." : "Register"}
              </button>
            </div>

            <p className="text-center">
              Already have an account?{" "}
              <Link to={role === "admin" ? "/adminlogin" : "/login"} className="text-decoration-none fw-semibold text-primary">
                Login
              </Link>
            </p>
          </form>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Register;
