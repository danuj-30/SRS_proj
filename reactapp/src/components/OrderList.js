import React from 'react';
import { useOrder } from '../context/OrderContext';
import { useHistory } from 'react-router-dom';
import './OrderList.css';

const OrderList = () => {
  const { orders } = useOrder();
  const history = useHistory();

  return (
    <div className="order-list">
      <h1>Order List</h1>
      
      <div className="action-buttons">
        <button className="btn-primary" onClick={() => history.push('/add-order')}>Add Order</button>
        <button className="btn-success">📊 View Analytics</button>
        <button className="btn-info">📋 Export Orders</button>
        <button className="btn-warning">⚙️ Settings</button>
        <button className="btn-secondary">🔍 Advanced Search</button>
      </div>
      
      <div className="orders-container">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-title" onClick={() => history.push(`/order/${order.id}`)} style={{cursor: 'pointer'}}>{order.productName}</div>
            <div className="order-actions">
              <button className="btn-outline-primary btn-sm" onClick={() => history.push(`/order/${order.id}`)}>👁️ View Details</button>
              <button className="btn-outline-success btn-sm" onClick={() => history.push(`/order-status/${order.id}`)}>✏️ Edit Quantity</button>
              <button className="btn-outline-danger btn-sm">🗑️ Delete</button>
              <button className="btn-outline-primary btn-sm">📄 Invoice</button>
              <button className="btn-outline-success btn-sm">📦 Ship</button>
              <button className="btn-outline-primary btn-sm">💬 Contact</button>
            </div>
          </div>
        ))}
        
        <div className="order-card non-existent-order" onClick={() => history.push('/order/999')}>
          <div className="order-title">Non-existent Order</div>
          <div className="order-actions">
            <button className="btn-outline-primary btn-sm">👁️ View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;