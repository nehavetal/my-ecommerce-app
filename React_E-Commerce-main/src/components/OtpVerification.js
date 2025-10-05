import React, { useState, useEffect } from "react";
import axios from "axios";

const OtpVerification = ({ email, onVerified }) => {
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (error || successMessage) {
      const timer = setTimeout(() => {
        setError("");
        setSuccessMessage("");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [error, successMessage]);

  const sendOtp = async () => {
    if (!email) {
      setError("Please enter your email to receive OTP.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await axios.post(`http://localhost:8080/api/generateOtp?email=${email}`);
      setOtpSent(true);
      setSuccessMessage("OTP sent to your email ✅");
    } catch (err) {
      console.error(err);
      setError("Failed to send OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!enteredOtp) {
      setError("Please enter the OTP.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await axios.post(
        `http://localhost:8080/api/verifyOtp?email=${email}&otp=${enteredOtp}`
      );
      setOtpVerified(true);
      setSuccessMessage("OTP Verified ✅ You can now proceed.");
      onVerified();
    } catch (err) {
      console.error(err);
      setError("Incorrect or expired OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-3 mt-3">
      {error && (
        <div className="alert alert-danger" role="alert" aria-live="assertive">
          {error}
        </div>
      )}
      {successMessage && (
        <div className="alert alert-success" role="alert" aria-live="polite">
          {successMessage}
        </div>
      )}

      {!otpSent ? (
        <button className="btn btn-dark w-100" onClick={sendOtp} disabled={loading}>
          {loading ? "Sending..." : "Send OTP"}
        </button>
      ) : !otpVerified ? (
        <>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter OTP"
            value={enteredOtp}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value)) {
                setEnteredOtp(value);
              }
            }}
            maxLength={6}
          />
          <button className="btn btn-dark w-100" onClick={verifyOtp} disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
          <button
            className="btn btn-link p-0 mt-2"
            onClick={sendOtp}
            disabled={loading}
            type="button"
          >
            Resend OTP
          </button>
        </>
      ) : (
        <p className="text-success">OTP Verified ✅</p>
      )}
    </div>
  );
};

export default OtpVerification;
