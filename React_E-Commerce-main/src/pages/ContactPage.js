import React, { useState } from "react";
import axios from "axios";
import { Navbar, Footer } from "../components/Index";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await axios.post(
        "http://localhost:8080/contact/saveMessage",
        formData
      );
      setSuccess("Message sent successfully ✅");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg, #f9f3fb, #f1e5fc)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      boxSizing: "border-box",
    },
    card: {
      background: "#fff",
      maxWidth: "500px",
      width: "100%",
      borderRadius: "20px",
      padding: "2rem",
      boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
      transition: "transform 0.3s ease",
    },
    input: {
      borderRadius: "12px",
      padding: "12px",
      border: "1px solid #ddd",
      width: "100%",
      marginBottom: "1rem",
      outline: "none",
      transition: "all 0.3s ease, box-shadow 0.3s ease",
    },
    textarea: {
      borderRadius: "12px",
      padding: "12px",
      border: "1px solid #ddd",
      width: "100%",
      marginBottom: "1rem",
      outline: "none",
      transition: "all 0.3s ease, box-shadow 0.3s ease",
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
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      position: "relative",
      overflow: "hidden",
    },
    error: { color: "red", textAlign: "center", marginBottom: "1rem" },
    success: { color: "green", textAlign: "center", marginBottom: "1rem" },
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 className="text-center mb-3 fw-bold text-dark">Contact Us ✨</h2>
          <p className="text-center text-muted mb-4">
            We'd love to hear from you! Fill out the form below.
          </p>

          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>{success}</p>}

          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="form-label fw-semibold">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                style={styles.input}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="form-label fw-semibold">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="name@example.com"
                style={styles.input}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="form-label fw-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Enter your message"
                style={styles.textarea}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="text-center">
              <button type="submit" style={styles.button} disabled={loading}>
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
