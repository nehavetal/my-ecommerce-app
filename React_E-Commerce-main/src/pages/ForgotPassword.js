import React, { useState } from "react";
import { Navbar, Footer } from "../components/Index";
import { useNavigate } from "react-router-dom";
import axios from "axios"; 

const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null); // Reset any previous error
    setLoading(true);

    try {
      // Send a request to the backend to send the reset email
      const response = await axios.post(
        "http://localhost:8080/user/forgotpassword",
        { email: trimmedEmail },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status === 200) {
        console.log("Reset link sent to:", trimmedEmail);
        setSubmitted(true);
      } else {
        setError("Error sending reset link. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
        <div
          className="card p-4 shadow rounded-4 text-center"
          style={{ maxWidth: "400px", width: "100%" }}
        >
          {!submitted ? (
            <>
              <h3 className="text-center mb-3 fw-bold">Forgot Password 🔑</h3>
              <p className="text-muted small text-center mb-4">
                Enter your registered email to reset your password.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3 text-start">
                  <label
                    htmlFor="resetEmail"
                    className="form-label fw-semibold"
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    id="resetEmail"
                    className="form-control rounded-3"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                {error && <p className="text-danger">{error}</p>}
                <button
                  type="submit"
                  className="btn w-100 rounded-3 fw-semibold"
                  style={{ backgroundColor: "#7e33a6", color: "white" }}
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            </>
          ) : (
            <>
              <h3 className="fw-bold text-success">✅ Link Sent!</h3>
              <p className="mt-3">
                A password reset link has been sent to <br />
                <strong>{email.trim()}</strong>
              </p>
              <button
                className="btn mt-3 w-100 rounded-3 fw-semibold"
                style={{ backgroundColor: "#7e33a6", color: "white" }}
                onClick={() => navigate("/login")}
              >
                Back to Login
              </button>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ForgotPassword;
