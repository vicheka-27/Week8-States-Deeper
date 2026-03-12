import React from "react";

export default function OrderCard({ order, onIncreaseQuantity, onDecreaseQuantity }) {
  return (
    <div className="order">
      <div>
        <h4>{order.product}</h4>
        <small>${order.price.toFixed(2)}</small>
      </div>

      <div className="order-quantity">
        <div
          className={`order-button ${order.quantity <= 1 ? "disable" : ""}`}
          onClick={order.quantity <= 1 ? undefined : onDecreaseQuantity}
        >
          -
        </div>
        <h4>{order.quantity}</h4>
        <div className="order-button" onClick={onIncreaseQuantity}>
          +
        </div>
      </div>
    </div>
  );
}