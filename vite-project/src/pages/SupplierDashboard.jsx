import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "../styles/SupplierDashboard.css";
export default function SupplierDashboard() {
  const { state } = useContext(ShopContext);

  return (
    <div className="page supplier-dashboard">
      <h2>Suppliers</h2>
      {state.suppliers.map(s => (
        <div key={s.id} className="card supplier-item">
          <p className="supplier-name">Name: {s.name}</p>
          <p>Contact: {s.contact}</p>
        </div>
      ))}
    </div>
  );
}
