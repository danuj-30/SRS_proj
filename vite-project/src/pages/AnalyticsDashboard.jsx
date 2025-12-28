import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "../styles/AnalyticsDashboard.css";

export default function AnalyticsDashboard() {
  const { state } = useContext(ShopContext);

  return (
    <div className="page">
      <h2>Analytics</h2>
      <div className="analytics-grid">
        <div className="analytics-card">
          <h2>{state.orders.length}</h2>
          <p>Total Orders</p>
        </div>
        <div className="analytics-card">
          <h2>{state.inventory.length}</h2>
          <p>Total Products</p>
        </div>
        <div className="analytics-card">
          <h2>{state.suppliers.length}</h2>
          <p>Total Suppliers</p>
        </div>
      </div>
    </div>
  );
}
