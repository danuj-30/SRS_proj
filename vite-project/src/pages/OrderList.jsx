import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import "../styles/OrderList.css";
export default function OrderList() {
  const { state } = useContext(ShopContext);

  return (
    <div className="page order-list">
      <h2>Orders</h2>
      {state.orders.map(order => (
        <div key={order.id} className="card order-item">
          <p>Customer: {order.customer}</p>
          <p>
            Status: <span className={`order-status ${order.status === 'Pending' ? 'status-pending' : 'status-delivered'}`}>{order.status}</span>
          </p>
          <p>Total: ₹{order.total}</p>
          <Link to={`/order/${order.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}
