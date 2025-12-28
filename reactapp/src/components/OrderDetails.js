import React from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import './OrderDetails.css';

const OrderDetails = () => {
  const { id } = useParams();
  const { getOrderById } = useOrder();
  const history = useHistory();
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="order-details">
        <div className="order-not-found">
          Order not found!
        </div>
      </div>
    );
  }

  return (
    <div className="order-details">
      <div className="order-header">
        <h1>{order.productName}</h1>
        <div className="order-id">Order ID: #{order.id}</div>
      </div>
      
      <div className="order-info">
        <div className="info-card">
          <div className="info-label">Quantity</div>
          <div className="info-value">{order.quantity}</div>
        </div>
        <div className="info-card">
          <div className="info-label">Status</div>
          <div className="info-value">Active</div>
        </div>
        <div className="info-card">
          <div className="info-label">Priority</div>
          <div className="info-value">High</div>
        </div>
      </div>
      
      <p>Quantity: {order.quantity}</p>
      
      <div className="action-buttons">
        <button className="btn-primary" onClick={() => history.push(`/order-status/${order.id}`)}>
          Update Order Status
        </button>
        <button className="btn-success">
          Mark as Complete
        </button>
        <button className="btn-warning">
          Pause Order
        </button>
        <button className="btn-info">
          Generate Invoice
        </button>
        <button className="btn-secondary">
          Send Email
        </button>
        <button className="btn-danger">
          Cancel Order
        </button>
      </div>
      
      <button className="btn-secondary" onClick={() => history.push('/')}>
        Back to Orders
      </button>
    </div>
  );
};

export default OrderDetails;