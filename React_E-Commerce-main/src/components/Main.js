import React from "react";
import "./Footer.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <>
      <div className="offer-strip text-white text-center py-2">
        <marquee behavior="scroll" direction="left" scrollamount="8">
          🎉 Mega Sale: Flat 50% Off on Electronics | 👗 Fashion Clearance Sale
          Starts at ₹299 | 🚚 Free Shipping on Orders Above ₹499 | 💳 Secure
          Payments & Easy Returns
        </marquee>
      </div>

      <div
        id="heroCarousel"
        className="carousel slide position-relative"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://img.freepik.com/premium-vector/dynamic-vector-illustration-shopping-carts-icon-dark-gradient-background-with-lens-flare_1174726-9245.jpg"
              className="d-block w-100"
              alt="Shopping Hero"
              style={{ maxHeight: "650px", objectFit: "cover" }}
            />

            <div
              className="position-absolute top-50 start-50 translate-middle d-flex gap-4 flex-wrap justify-content-center"
              style={{ zIndex: 3 }}
            >
              <div className="icon-bubble">
                <i className="fas fa-tshirt"></i>
              </div>
              <div className="icon-bubble">
                <i className="fas fa-shoe-prints"></i>
              </div>
              <div className="icon-bubble">
                <i className="fas fa-gem"></i>
              </div>
              <div className="icon-bubble">
                <i className="fas fa-laptop"></i>
              </div>
              <div className="icon-bubble">
                <i className="fas fa-mobile-alt"></i>
              </div>
            </div>
          </div>
        </div>

        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: "rgba(0,0,0,0.45)", zIndex: 2 }}
        >
          <div className="container text-white text-center">
            <h1 className="display-3 fw-bold mb-4 animate__animated animate__fadeInDown floating">
              New Season Arrivals
            </h1>
            <p
              className="lead mb-5 animate__animated animate__fadeInUp animate__delay-1s"
              style={{ maxWidth: "700px", margin: "0 auto" }}
            >
              Explore our latest collection of fashion, gadgets & accessories.
              Premium quality. Bold designs. Made for you.
            </p>
            <a
              href="/product"
              className="btn btn-gradient btn-lg px-5 py-3 animate__animated animate__fadeInUp animate__delay-2s glow-btn"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>

      <div className="container my-5">
        <div className="row text-center g-4">
          <div className="col-md-3">
            <div className="offer-card white-card">
              <i className="fas fa-tag fa-3x icon-discount"></i>
              <h6 className="fw-bold mt-3">Big Discounts</h6>
              <p>Up to 70% off on top brands</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="offer-card white-card">
              <i className="fas fa-shipping-fast fa-3x icon-shipping"></i>
              <h6 className="fw-bold mt-3">Free Shipping</h6>
              <p>On all orders above ₹499</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="offer-card white-card">
              <i className="fas fa-sync-alt fa-3x icon-returns"></i>
              <h6 className="fw-bold mt-3">Easy Returns</h6>
              <p>7 days hassle-free return</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="offer-card white-card">
              <i className="fas fa-headset fa-3x icon-support"></i>
              <h6 className="fw-bold mt-3">24/7 Support</h6>
              <p>We are here to help anytime</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container my-5">
        <div className="row text-center g-4">
          <div className="col-md-3">
            <div className="trust-card white-card">
              <i className="fas fa-lock fa-3x icon-secure"></i>
              <h6 className="fw-bold mt-3">100% Secure Payments</h6>
              <p>Pay with confidence</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="trust-card white-card">
              <i className="fas fa-box-open fa-3x icon-product"></i>
              <h6 className="fw-bold mt-3">Authentic Products</h6>
              <p>Only genuine items</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="trust-card white-card">
              <i className="fas fa-undo fa-3x icon-return"></i>
              <h6 className="fw-bold mt-3">7-Day Easy Return</h6>
              <p>No questions asked</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="trust-card white-card">
              <i className="fas fa-award fa-3x icon-quality"></i>
              <h6 className="fw-bold mt-3">Quality Guaranteed</h6>
              <p>Top-notch products</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Offer Strip */
        .offer-strip {
          background: linear-gradient(90deg, #7e33a6, #9d50bb);
          font-weight: 500;
          font-size: 15px;
        }

        /* Floating animation for hero heading */
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .floating {
          animation: float 4s ease-in-out infinite;
        }

        /* Hero Icons */
        .icon-bubble {
          background: rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          padding: 20px;
          color: #fff;
          font-size: 28px;
          animation: bounce 3s infinite;
        }
        .icon-bubble:nth-child(2) { animation-delay: 0.5s; }
        .icon-bubble:nth-child(3) { animation-delay: 1s; }
        .icon-bubble:nth-child(4) { animation-delay: 1.5s; }
        .icon-bubble:nth-child(5) { animation-delay: 2s; }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        /* Button */
        .glow-btn {
          background: linear-gradient(135deg, #7e33a6, #9d50bb);
          color: #fff;
          border-radius: 50px;
          font-weight: 600;
          transition: 0.3s;
          box-shadow: 0 0 0 rgba(157, 80, 187, 0.6);
        }
        .glow-btn:hover {
          transform: scale(1.07);
          box-shadow: 0 0 20px rgba(157, 80, 187, 0.8);
        }

        /* Card Styling (Both Offer & Trust) */
        .white-card {
          background: #fff;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        .white-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.15);
        }

        /* Icon Colors */
        .icon-discount { color: #e63946; }
        .icon-shipping { color: #0077b6; }
        .icon-returns { color: #06d6a0; }
        .icon-support { color: #ffb703; }
        .icon-secure { color: #1d3557; }
        .icon-product { color: #6a4c93; }
        .icon-return { color: #219ebc; }
        .icon-quality { color: #ff006e; }

        .white-card i {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
      `}</style>
    </>
  );
};

export default Home;
