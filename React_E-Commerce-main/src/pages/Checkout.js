// ⬇️ Imports stay the same
import React, { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";
import { clearCart } from "../redux/action";
import axios from "axios";
import { Oval } from "react-loader-spinner";

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart  || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    pincode: "",
    mobileNumber: "",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [discountCode, setDiscountCode] = useState("");
  const [discountValue, setDiscountValue] = useState(0);
  const [discountApplied, setDiscountApplied] = useState(false);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = item.price || 0;
      const quantity = item.qty || 1;
      return sum + price * quantity;
    }, 0);
  }, [cartItems]);

  const shipping = 30;
  const totalAmount = Math.max(subtotal + shipping - discountValue, 1);

  const formatCurrency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format;

  const handleChange = (e) => {
    const { id, value } = e.target;
    if (["pincode", "mobileNumber"].includes(id)) {
      const maxLength = id === "pincode" ? 6 : 10;
      const newValue = value.replace(/\D/g, "").slice(0, maxLength);
      setFormData((prev) => ({ ...prev, [id]: newValue }));
      return;
    }
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const applyDiscount = () => {
    if (!discountCode.trim()) return alert("Enter discount code");

    let discount = 0;
    if (discountCode.toUpperCase() === "SAVE10") discount = subtotal * 0.1;
    else if (discountCode.toUpperCase() === "SAVE50") discount = 50;
    else return alert("Invalid discount code ❌");

    setDiscountValue(discount);
    setDiscountApplied(true);
    alert(`Discount applied: -₹${discount.toFixed(2)} ✅`);
  };

  const sendOtp = async () => {
    if (!formData.email.trim()) return alert("Please enter your email!");
    try {
      await axios.post(
        `http://localhost:8080/api/generateOtp?email=${formData.email}`
      );
      setOtpSent(true);
      alert("OTP sent to your email ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP ❌");
    }
  };

  const verifyOtp = async () => {
    if (!otpInput.trim()) return alert("Enter OTP!");
    try {
      const response = await axios.post(
        `http://localhost:8080/api/verifyOtp?email=${formData.email}&otp=${otpInput}`
      );
      if (response.status === 200) {
        setOtpVerified(true);
        alert("OTP verified ✅ You can now pay");
      }
    } catch (err) {
      console.error(err);
      alert("Invalid or expired OTP ❌");
    }
  };

  const handlePayment = async () => {
    if (!otpVerified) return alert("Please verify OTP before payment!");
    if (!window.Razorpay) {
      alert("Razorpay not loaded! Add script in index.html");
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        userEmail: formData.email,
        total: totalAmount,
        cartObj: cartItems,
        paymentMethod: "razorpay",
        paymentDetailsObj: formData,
        discountApplied: discountValue,
      };

      const backendResponse = await axios.post(
        "http://localhost:8080/api/orders/razorpay",
        orderData
      );
      const { orderId, key, id } = backendResponse.data;

      const options = {
        key: key,
        amount: Math.round(totalAmount * 100),
        currency: "INR",
        name: "TrendyBazaar",
        description: `Order #${id}`,
        order_id: orderId,
        handler: async function () {
          try {
            await axios.post(
              "http://localhost:8080/api/orders",
              orderData
            );
            dispatch(clearCart());
            alert("Payment successful! ✅ Order details sent to your email");
            navigate("/payment-success", { state: { orderId: id } });
          } catch (err) {
            console.error(err);
            alert("Payment succeeded but saving order failed ❌");
          }
        },
        prefill: {
          name: formData.firstName + " " + formData.lastName,
          email: formData.email,
          contact: formData.mobileNumber,
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        alert("Payment failed ❌ " + response.error.description);
        console.error(response.error);
      });
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Payment failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center">Checkout</h1>
        <hr />
        <div className="row">
          <div className="col-md-7 mb-4">
            <div className="card shadow-sm">
              <div className="card-header bg-dark text-white">
                <h4 className="mb-0">Billing</h4>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      id="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      id="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <input
                  type="email"
                  className="form-control mb-2"
                  placeholder="Email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Address"
                  id="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Pincode"
                  id="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Mobile Number"
                  id="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                />
                <div className="mb-3">
                  {!otpSent ? (
                    <button
                      className="btn btn-dark w-100"
                      type="button"
                      onClick={sendOtp}
                    >
                      Send OTP
                    </button>
                  ) : !otpVerified ? (
                    <>
                      <input
                        type="text"
                        className="form-control mb-2"
                        placeholder="Enter OTP"
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value)}
                      />
                      <button
                        className="btn btn-dark w-100"
                        type="button"
                        onClick={verifyOtp}
                      >
                        Verify OTP
                      </button>
                    </>
                  ) : (
                    <p className="text-success">OTP Verified ✅</p>
                  )}
                </div>

                <div className="d-flex gap-2 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Discount Code"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    disabled={discountApplied}
                  />
                  <button
                    className="btn btn-dark"
                    type="button"
                    onClick={applyDiscount}
                    disabled={discountApplied}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-5">
            <div className="card shadow-sm">
              <div className="card-header bg-dark text-white">
                <h4 className="mb-0">Order Summary</h4>
              </div>
              <div className="card-body">
                <div>
                  <p>Subtotal: {formatCurrency(subtotal)}</p>
                  <p>Shipping: {formatCurrency(shipping)}</p>
                  {discountApplied && (
                    <p>Discount Applied: {formatCurrency(discountValue)}</p>
                  )}
                  <hr />
                  <h5>Total: {formatCurrency(totalAmount)}</h5>
                </div>

                {loading ? (
                  <div className="text-center">
                    <Oval color="#00BFFF" height={50} width={50} />
                  </div>
                ) : (
                  <button
                    className="btn btn-success w-100"
                    type="button"
                    onClick={handlePayment}
                    disabled={!otpVerified || loading}
                  >
                    {`Pay ${formatCurrency(totalAmount)}`}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
