import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(sessionStorage.getItem("user"));

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };
//The useEffect hook in React is used to perform side effects
//  (like data fetching, DOM manipulation, timers) in function components. It runs after the component renders.
  useEffect(() => {
    setUser(sessionStorage.getItem("user"));
    return () => {
    };
  }, []);

  return (
    <footer className="footer pt-5" style={{ background: "#1a0526ff" }}>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="mb-3">About Us</h5>
            <p className="footer-text">
              We are a leading e-commerce platform offering high-quality
              products at affordable prices. Shop with confidence and enjoy
              fast delivery worldwide.
            </p>
          </div>

          <div className="col-md-2 mb-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Customer Service</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/cart">Cart</Link></li>
              {user ? (
                <li>
                  <button onClick={handleLogout} className="footer-link">
                    Logout
                  </button>
                </li>
              ) : (
                <>
                  <li><Link to="/login">Login</Link></li>
                  <li><Link to="/register">Register</Link></li>
                </>
              )}
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Follow Us</h5>
            <div className="d-flex gap-3 social-icons">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://web.whatsapp.com/" target="_blank" rel="noreferrer">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="https://www.instagram.com/_neha_1848/" target="_blank" rel="noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://github.com/nehavetal" target="_blank" rel="noreferrer">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="bg-light" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pb-3">
          <p className="mb-0 footer-text">
            &copy; {new Date().getFullYear()} TrendyBazaar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
