import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Footer, Navbar } from "../components/Index";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate();

  const faqs = [
    {
      question: "What payment methods do you accept?",
      answer: "We accept credit cards, debit cards, PayPal, and UPI payments.",
    },
    {
      question: "What is your return policy?",
      answer: "You can return products within 14 days of delivery for a full refund.",
    },
    {
      question: "How long does shipping take?",
      answer: "Shipping usually takes 3-7 business days depending on your location.",
    },
    {
      question: "How can I track my order?",
      answer: "After placing an order, you can track it using the tracking ID sent to your email.",
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes! We ship worldwide. Shipping charges may vary by location.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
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
      maxWidth: "700px",
      width: "100%",
      borderRadius: "20px",
      padding: "2rem",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      transition: "transform 0.3s ease",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#1a0526ff",
      fontWeight: "700",
    },
    faqItem: {
      borderBottom: "1px solid #ddd",
      padding: "15px 0",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    question: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: "18px",
      fontWeight: "600",
      color: "#333",
    },
    icon: {
      fontSize: "24px",
      transition: "transform 0.3s ease",
    },
    answer: {
      overflow: "hidden",
      fontSize: "16px",
      color: "#555",
      maxHeight: 0,
      transition: "all 0.3s ease",
    },
    answerActive: {
      maxHeight: "200px",
      padding: "10px 0",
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
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.heading}>Frequently Asked Questions</h2>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={styles.faqItem}
              onClick={() => toggleFAQ(index)}
            >
              <div style={styles.question}>
                <span>{faq.question}</span>
                <span style={styles.icon}>{activeIndex === index ? "−" : "+"}</span>
              </div>
              <div
                style={{
                  ...styles.answer,
                  ...(activeIndex === index ? styles.answerActive : {}),
                }}
              >
                {faq.answer}
              </div>
            </div>
          ))}

          <button
            style={styles.homeButton}
            onClick={() => navigate("/home")}
          >
            Go to Home
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FAQ;
