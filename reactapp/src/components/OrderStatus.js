import React, { useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import './OrderStatus.css';

const OrderStatus = () => {
  const { id } = useParams();
  const { getOrderById, updateOrderQuantity } = useOrder();
  const history = useHistory();
  const order = getOrderById(id);
  const [currentQuantity, setCurrentQuantity] = useState(order?.quantity || 0);

  if (!order) {
    return (
      <div className="order-status">
        <div className="order-not-found">
          ⚠️ Order not found!
        </div>
      </div>
    );
  }

  const increaseQuantity = () => {
    const newQuantity = currentQuantity + 1;
    setCurrentQuantity(newQuantity);
    updateOrderQuantity(order.id, newQuantity);
  };

  const decreaseQuantity = () => {
    const newQuantity = Math.max(0, currentQuantity - 1);
    setCurrentQuantity(newQuantity);
    updateOrderQuantity(order.id, newQuantity);
  };

  return (
    <div className="order-status">
      <div className="status-header">
        <h2>✏️ Update Order Quantity</h2>
      </div>
      
      <div className="current-quantity">
        Current Quantity: {currentQuantity}
      </div>
      
      <div className="quantity-controls">
        <button className="quantity-btn decrease" onClick={decreaseQuantity}>
          -
        </button>
        <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1a1a1a'}}>
          {currentQuantity}
        </div>
        <button className="quantity-btn increase" onClick={increaseQuantity}>
          +
        </button>
      </div>
      
      <div className="quick-actions">
        <button className="btn-outline-primary">
          💾 Save Changes
        </button>
        <button className="btn-outline-success">
          ✓ Apply & Continue
        </button>
        <button className="btn-outline-warning">
          ↻ Reset to Original
        </button>
        <button className="btn-outline-primary">
          📄 Print Label
        </button>
        <button className="btn-outline-success">
          📦 Update Shipping
        </button>
        <button className="btn-outline-warning">
          📊 View History
        </button>
      </div>
      
      <button className="back-btn" onClick={() => history.push(`/order/${order.id}`)}>
        Back to Order
      </button>
    </div>
  );
};

export default OrderStatus;