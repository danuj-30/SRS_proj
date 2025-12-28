import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { useHistory } from 'react-router-dom';
import './AddOrder.css';

const AddOrder = () => {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const { addOrder } = useOrder();
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (productName && quantity) {
      addOrder({ productName, quantity });
      history.push('/');
    }
  };

  return (
    <div className="add-order">
      <div className="form-header">
        <h2>📎 Add New Order</h2>
        <p>Fill in the details below to create a new order</p>
      </div>
      
      <form className="add-order-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Product Name</label>
          <input
            className="form-input"
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Quantity</label>
          <input
            className="form-input"
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        
        <div className="form-actions">
          <button className="btn-primary" type="submit">Submit</button>
          <button className="btn-success" type="button">💾 Save Draft</button>
          <button className="btn-secondary" type="button" onClick={() => history.push('/')}>← Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddOrder;