import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showAnimation, setShowAnimation] = useState(false);

  const orderId = location.state?.orderId || null;
  const amount = location.state?.amount || null;
  const timestamp = location.state?.timestamp || null;

  useEffect(() => {
    if (!location.state) {
      navigate("/", { replace: true }); // redirect if accessed directly
    } else {
      setShowAnimation(true);
    }
  }, [location.state, navigate]);

  const formatDate = (ts) =>
    ts
      ? new Date(ts).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      : "";

  return (
    <>
      <Navbar />
      <main
        className="container text-center py-5"
        aria-labelledby="payment-success-heading"
        aria-live="assertive"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: showAnimation ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mb-4"
        >
          <FaCheckCircle size={100} className="text-success" aria-hidden="true" />
        </motion.div>

        <motion.h1
          id="payment-success-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-success mb-3 fw-bold"
        >
          Payment Successful!
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="lead mb-2"
        >
          Your order has been placed successfully.
        </motion.p>

        {orderId && (
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mb-2"
          >
            <strong>Order ID:</strong> {orderId}
          </motion.p>
        )}

        {amount !== null && (
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mb-2"
          >
            <strong>Amount Paid:</strong> ₹{amount}
          </motion.p>
        )}

        {timestamp && (
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mb-4"
          >
            <strong>Date:</strong> {formatDate(timestamp)}
          </motion.p>
        )}

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Link
            to="/"
            className="btn btn-dark px-4 py-2 fw-semibold"
            aria-label="Go back to home page"
          >
            <i className="fa fa-home me-2" aria-hidden="true"></i> Go to Home
          </Link>
        </motion.div>
      </main>
      <Footer />
    </>
  );
};

export default PaymentSuccess;
