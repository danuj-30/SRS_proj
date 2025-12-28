import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "../styles/OrderDetails.css";
export default function OrderDetails() {
  const { id } = useParams();
  const { state } = useContext(ShopContext);

  const order = state.orders.find(o => o.id === Number(id));

  if (!order) return <p>Order not found</p>;

  return (
    <div className="page order-details">
      <h2>Order Details</h2>
      <p>Customer: {order.customer}</p>
      <p>Status: {order.status}</p>
      <p>Total Amount: ₹{order.total}</p>
    </div>
  );
}
