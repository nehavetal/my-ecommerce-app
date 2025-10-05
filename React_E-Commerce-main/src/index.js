import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";

// Import pages
import {
  Home,
  Products,
  AboutPage,
  ContactPage,
  Cart,
  Login,
  Register,
  Checkout,
  PageNotFound,
  OrderSuccess,
  FAQ,
  Terms,
  ForgotPassword,
  ProductDetail,
  PaymentSuccess,
  Profile,
  AdminPage
} from "./pages";

import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "react-hot-toast";

// --- PrivateRoute: Protect pages for logged-in users ---
const PrivateRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem("user");
  return isLoggedIn ? children : <Navigate to="/login" />;
};

// --- PublicRoute: Redirect logged-in users away from login/register ---
const PublicRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem("user");
  return isLoggedIn ? <Navigate to="/home" /> : children;
};

// --- Main render ---
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <BrowserRouter>
      <ScrollToTop>
        <Routes>
          {/* Public login/register routes */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <Login/>
              </PublicRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login/>
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register/>
              </PublicRoute>
            }
          />

          {/* Protected Home */}
          <Route
            path="/home"
            element={
              <PrivateRoute>
                <Home/>
              </PrivateRoute>
            }
          />

          {/* Other routes */}
          <Route path="/product" element={<Products/>} />
          <Route path="/product/:id" element={<ProductDetail/>} />
          <Route path="/about" element={<AboutPage/>} />
          <Route path="/contact" element={<ContactPage/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/checkout" element={<Checkout/>} />
          <Route path="/checkout/:id" element={<Checkout/>} />
          <Route path="/order-success" element={<OrderSuccess/>} />
          <Route path="/faq" element={<FAQ/>} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/forgotpassword" element={<ForgotPassword/>} />
          <Route path="/adminPage" element={<AdminPage/>} />
          <Route path="/payment-success" element={<PaymentSuccess/>} />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile/>
              </PrivateRoute>
            }
          />

          <Route path="*" element={<PageNotFound/>} />
        </Routes>
      </ScrollToTop>
      <Toaster />
    </BrowserRouter>
  </Provider>
);
