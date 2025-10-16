import React, { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    getTotalPrice,
  } = useContext(CartContext);

  const items = cart.items;
  const [paymentMethod, setPaymentMethod] = useState("cash"); // default to cash
  const [paymentMessage, setPaymentMessage] = useState("");

  const handleCheckout = () => {
    if (paymentMethod === "cash") {
      setPaymentMessage("✅ Order placed! You will pay with cash on delivery.");
    } else {
      // in real life, redirect to payment gateway here
      setPaymentMessage("💳 Redirecting to secure online payment...");
      setTimeout(() => {
        setPaymentMessage("✅ Payment successful! Your order is confirmed.");
      }, 2000);
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty 🛍️</h2>
        <p>Looks like you haven’t added anything yet.</p>
        <Link to="/shop" className="back-to-shop">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="cart-title">Your Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)}</p>
              </div>

              <div className="cart-quantity">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>

              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <p>Total Items: {items.length}</p>
          <p className="cart-total">
            Total: <strong>${getTotalPrice().toFixed(2)}</strong>
          </p>

          <div className="payment-section">
            <h3>Choose Payment Method</h3>
            <div className="payment-options">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                />
                Cash on Delivery 💵
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={() => setPaymentMethod("online")}
                />
                Pay Online 💳
              </label>
            </div>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            {paymentMethod === "cash" ? "Place Order" : "Pay Now"}
          </button>

          {paymentMessage && (
            <p className="payment-message">{paymentMessage}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
