import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FaHome,
  FaShoppingCart,
  FaUser,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt
} from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const cartItems = useSelector((state) =>//To read data from the Redux store.
    (state.cart || []).reduce((total, item) => total + item.qty, 0)
  );

  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user")); // Parse the user object from sessionStorage

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/");
    toast.success("Logged out successfully"); // success msg like altert
  };

  const handleCartClick = (e) => {
    if (!user) {
      e.preventDefault();
      toast.info("Please login to view your cart");
      navigate("/login");
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top shadow-sm">
        <div className="container-fluid px-3 px-lg-5">
          <NavLink className="navbar-brand custom-brand" to="/">
            TrendyBazaar
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto text-center">
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    "nav-link d-flex align-items-center" + (isActive ? " active" : "")
                  }
                  to="/"
                >
                  <FaHome className="me-2 icon" />
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    "nav-link d-flex align-items-center" + (isActive ? " active" : "")
                  }
                  to="/product"
                >
                  <FaShoppingCart className="me-2 icon" />
                  Products
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    "nav-link" + (isActive ? " active" : "")
                  }
                  to="/about"
                >
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    "nav-link" + (isActive ? " active" : "")
                  }
                  to="/contact"
                >
                  Contact
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center flex-wrap justify-content-center buttons mt-2 mt-lg-0">
              {user ? (
                <>
                  <NavLink
                    to="/profile"
                    className="btn btn-outline-dark m-1 d-flex align-items-center"
                  >
                    <FaUser className="me-2 icon" />
                    {user.name} {/* Display the user's name */}
                  </NavLink>
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline-dark m-1 d-flex align-items-center"
                  >
                    <FaSignOutAlt className="me-2 icon" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="btn btn-outline-dark m-1 d-flex align-items-center"
                  >
                    <FaSignInAlt className="me-2 icon" />
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="btn btn-outline-dark m-1 d-flex align-items-center"
                  >
                    <FaUserPlus className="me-2 icon" />
                    Register
                  </NavLink>
                </>
              )}

              <NavLink
                to="/cart"
                className="btn btn-outline-dark m-1 d-flex align-items-center position-relative btn-cart"
                onClick={handleCartClick}
              >
                <FaShoppingCart className="me-2 icon" />
                Cart
                <span className="badge">{cartItems}</span>
              </NavLink>

              
            </div>
          </div>
        </div>
      </nav>

      {/* Responsive Styling */}
      <style jsx>{`
        .navbar {
          background: linear-gradient(270deg, #eabbf4ff);
          height: 60px;
          padding: 0 !important;
        }

        .navbar:hover {
          background: linear-gradient(270deg, #e7d6ebff);
        }

        .navbar-brand.custom-brand {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(90deg, #1c1f4a, #4b0082, #6a0dad, #1c1f4a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 1px;
          font-family: 'Poppins', sans-serif;
          margin-bottom: 0;
          background-size: 300% 300%;
          animation: gradientShift 6s ease infinite;
        }

        .user-email {
          font-size: 0.85rem;
          color: #777;
          margin-left: 10px;
          font-style: italic;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .nav-link {
          color: #333;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 0.4rem 0.7rem;
          transition: 0.3s;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #2c3e50;
          transform: scale(1.05);
        }

        .buttons .btn {
          font-size: 0.85rem;
          font-weight: 600;
          padding: 0.4rem 0.75rem;
          transition: 0.3s;
        }

        .buttons .btn:hover {
          background-color: #fff307ff;
          color: #fff;
          transform: scale(1.05);
        }

        .icon {
          font-size: 1rem;
          transition: 0.3s;
        }

        .icon:hover {
          transform: scale(1.2);
          color: #fff307ff;
        }

        .btn-cart {
          position: relative;
        }

        .badge {
          position: absolute;
          top: 0;
          right: 0;
          transform: translate(50%, -50%);
          background-color: #ffc107;
          color: #000;
          font-size: 0.75rem;
          font-weight: bold;
          padding: 0.3em 0.6em;
          border-radius: 50%;
          animation: pulse 1s infinite;
          z-index: 10;
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 0 rgba(255, 193, 7, 0.6);
          }
          50% {
            box-shadow: 0 0 8px rgba(255, 193, 7, 0.8);
          }
        }

        /* Responsive Adjustments */
        @media (max-width: 991px) {
          .navbar {
            height: auto;
            padding: 0.5rem 1rem;
          }

          .navbar-nav {
            flex-direction: column;
            align-items: center;
          }

          .buttons {
            justify-content: center;
            width: 100%;
          }

          .buttons .btn {
            width: 90%;
            text-align: center;
            margin: 0.3rem 0;
          }
        }

        @media (max-width: 576px) {
          .navbar-brand.custom-brand {
            font-size: 1.1rem;
          }

          .nav-link {
            font-size: 1rem;
          }

          .icon {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
