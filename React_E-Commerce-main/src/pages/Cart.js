import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart, clearCart } from "../redux/action";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Footer } from "../components/Index";

const Cart = () => {
  const cart = useSelector((state) => state.cart || []);
  const dispatch = useDispatch();//modify the global state
  const navigate = useNavigate();

  const addItem = (product) => dispatch(addCart(product));
  const removeItem = (product) => dispatch(delCart(product));
  const clearAll = () => dispatch(clearCart());

  const totalItems = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
  const shipping = subtotal > 0 ? 30 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <div className="container text-center py-5">
          <h2>Your Cart is Empty</h2>
          <Link to="/product" className="btn btn-dark mt-3">
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <h1 className="text-center mb-4">Shopping Cart</h1>
        <div className="row">
          <div className="col-md-8">
            {cart.map((item) => (
              <div key={item.id} className="card mb-3 p-3">
                <div className="row align-items-center">
                  <div className="col-md-3">
                    
                    {item.name}
                  </div>
                  <div className="col-md-5">
                    <h5>{item.title}</h5>
                    <p>₹{item.price}</p>
                  </div>
                  <div className="col-md-4 d-flex align-items-center">
                    <button
                      className="btn btn-outline-dark mx-1"
                      onClick={() => removeItem(item)}
                      disabled={item.qty === 1}
                      aria-label={`Remove one ${item.title}`}
                    >
                      -
                    </button>
                    <span className="mx-2">{item.qty}</span>
                    <button
                      className="btn btn-outline-dark mx-1"
                      onClick={() => addItem(item)}
                      aria-label={`Add one ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn-danger mt-3" onClick={clearAll}>
              Clear Cart
            </button>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h5>Order Summary</h5>
              <p>Products ({totalItems}) : ₹{subtotal.toFixed(2)}</p>
              <p>Shipping: ₹{shipping}</p>
              <hr />
              <h5>Total: ₹{total.toFixed(2)}</h5>
              <button
                className="btn btn-dark w-100 mt-3"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Cart;
