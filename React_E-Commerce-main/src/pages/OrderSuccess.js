import React, { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const orderId = location.state?.orderId;
  const amount = location.state?.amount;
  const timestamp = location.state?.timestamp;

  useEffect(() => {
    if (!location.state || !orderId || isNaN(Number(amount))) {
      navigate("/", { replace: true });
    }
  }, [location.state, orderId, amount, navigate]);

  const formatDate = (ts) =>
    ts
      ? new Date(ts).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      : "";

  const formatAmount = (amt) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amt);

  return (
    <>
      <Navbar />
      <main className="container my-5 py-5 text-center" aria-live="polite">
        {orderId ? (
          <>
            <h1 className="text-success mb-4 fw-bold">✅ Payment Successful</h1>
            <p className="lead mb-3">Thank you for your purchase!</p>
            <div className="mb-4">
              <p>
                <strong>Order ID:</strong> {orderId}
              </p>
              {amount && !isNaN(Number(amount)) && (
                <p>
                  <strong>Amount Paid:</strong> {formatAmount(Number(amount))}
                </p>
              )}
              {timestamp && (
                <p>
                  <strong>Date:</strong> {formatDate(timestamp)}
                </p>
              )}
            </div>
            <Link to="/" className="btn btn-dark fw-semibold px-4 py-2">
              Continue Shopping
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-danger mb-4 fw-bold">❌ Payment Failed</h1>
            <p className="lead mb-3">There was an issue processing your payment.</p>
            <Link to="/checkout" className="btn btn-dark fw-semibold px-4 py-2">
              Try Again
            </Link>
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default OrderSuccess;
