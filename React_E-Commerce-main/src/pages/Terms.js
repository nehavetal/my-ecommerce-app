import React from "react";
import { useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";

const Terms = () => {
  const navigate = useNavigate();

  const terms = [
    {
      title: "1. Use of Website",
      description:
        "You must use our website for lawful purposes only. Do not engage in any activity that may harm the website or other users.",
    },
    {
      title: "2. Account Responsibility",
      description:
        "You are responsible for maintaining the confidentiality of your account and password and for all activities that occur under your account.",
    },
    {
      title: "3. Orders and Payments",
      description:
        "All orders are subject to acceptance and availability. Payment must be made through authorized methods only.",
    },
    {
      title: "4. Returns and Refunds",
      description:
        "Please review our return and refund policies before making any purchase. Refunds are subject to our approval.",
    },
    {
      title: "5. Limitation of Liability",
      description:
        "We are not liable for any indirect, incidental, or consequential damages arising from your use of the website.",
    },
  ];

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
      maxWidth: "800px",
      width: "100%",
      borderRadius: "20px",
      padding: "2.5rem",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#1a0526ff",
      fontWeight: "700",
    },
    termItem: {
      marginBottom: "20px",
    },
    title: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#333",
      marginBottom: "8px",
    },
    description: {
      fontSize: "16px",
      color: "#555",
      lineHeight: "1.6",
    },
    homeButton: {
      marginTop: "30px",
      fontSize: "1rem",
      fontWeight: 600,
      background: "linear-gradient(135deg, #7e33a6, #9b51e0)",
      border: "none",
      color: "#fff",
      padding: "12px 20px",
      borderRadius: "12px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "block",
      marginLeft: "auto",
      marginRight: "auto",
    },
  };

  return (
    <>
      <Navbar />
      <main style={styles.container} aria-labelledby="terms-heading">
        <section style={styles.card}>
          <h2 id="terms-heading" style={styles.heading}>
            Terms & Conditions
          </h2>
          {terms.map((term, index) => (
            <article key={index} style={styles.termItem}>
              <h5 style={styles.title}>{term.title}</h5>
              <p style={styles.description}>{term.description}</p>
            </article>
          ))}

          <button
            style={styles.homeButton}
            onClick={() => navigate("/home")}
            aria-label="Return to homepage"
          >
            Go to Home
          </button>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Terms;
