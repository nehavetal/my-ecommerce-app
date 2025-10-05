import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Footer, Navbar } from "../components/Index";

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
      transition: "all 0.3s ease",
    }}
  >
    {label}
  </div>
);

const Login = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const sanitizedData = {
      email: loginData.email.trim(),
      password: loginData.password.trim(),
    };

    try {
      if (isAdmin) {
        if (
          sanitizedData.email === "nehavetal520@gmail.com" &&
          sanitizedData.password === "@Neha123"
        ) {
          const sessionData = {
            name: "Admin",
            email: "nehavetal520@gmail.com",
            role: "admin",
            timestamp: Date.now(),
          };
          sessionStorage.setItem("user", JSON.stringify(sessionData));
          navigate("/adminpage"); 
        } else {
          setError("Invalid Admin credentials ❌");
        }
        return; 
      }

      const response = await axios.post(
        "http://localhost:8080/user/login",
        sanitizedData,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      const userData = response.data?.user;
      if (!userData?.name || !userData?.email) throw new Error("Invalid user data");

      const sessionData = {
        name: userData.name,
        email: userData.email,
        role: "user",
        timestamp: Date.now(),
      };

      sessionStorage.setItem("user", JSON.stringify(sessionData));
      navigate("/home");
    } catch (err) {
      setError("Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #f9f3fb, #f1e5fc)",
      padding: "2rem",
    },
    card: {
      background: "#fff",
      maxWidth: "400px",
      width: "100%",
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
    passwordWrapper: { position: "relative" },
    showPasswordBtn: {
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "none",
      border: "none",
      color: "#7e33a6",
      fontWeight: 600,
      cursor: "pointer",
    },
    button: {
      fontSize: "1rem",
      fontWeight: 600,
      background: "linear-gradient(135deg, #7e33a6, #9b51e0)",
      border: "none",
      color: "#fff",
      padding: "12px",
      borderRadius: "12px",
      width: "100%",
      cursor: "pointer",
    },
    buttonDisabled: { opacity: 0.7, cursor: "not-allowed" },
    error: { color: "red", textAlign: "center", marginBottom: "1rem" },
    toggleWrapper: {
      display: "flex",
      justifyContent: "center",
      marginBottom: "1rem",
    },
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 className="text-center mb-3 fw-bold text-dark">
            {isAdmin ? "Admin Login 👑" : "User Login 👤"}
          </h2>

          <div style={styles.toggleWrapper}>
            <ToggleButton
              active={!isAdmin}
              label="User"
              onClick={() => setIsAdmin(false)}
            />
            <ToggleButton
              active={isAdmin}
              label="Admin"
              onClick={() => setIsAdmin(true)}
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="form-label fw-semibold">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                style={styles.input}
                value={loginData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div style={styles.passwordWrapper}>
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="*********"
                style={styles.input}
                value={loginData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                style={styles.showPasswordBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="text-center">
              <button
                type="submit"
                style={{
                  ...styles.button,
                  ...(loading ? styles.buttonDisabled : {}),
                }}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>

            {!isAdmin && (
              <>
                <p className="text-center mt-2">
                  <Link
                    to="/register"
                    state={{ role: "user" }}
                    className="text-decoration-none fw-semibold text-primary"
                  >
                    New here? Register
                  </Link>
                </p>
                <p className="text-center mt-2">
                  <Link
                    to="/ForgotPassword"
                    className="text-decoration-none fw-semibold text-primary"
                  >
                    Forgot Password?
                  </Link>
                </p>
              </>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
