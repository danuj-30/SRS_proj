import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "../styles/InventoryDashboard.css";
export default function InventoryDashboard() {
  const { state } = useContext(ShopContext);

  return (
    <div className="page inventory-dashboard">
      <h2>Inventory Dashboard</h2>
      <table className="inventory-table card">
        <thead>
          <tr>
            <th>Name</th>
            <th>Stock</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {state.inventory.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td className={item.stock < 5 ? 'low-stock' : ''}>{item.stock}</td>
              <td>{item.stock < 5 ? 'Low Stock!' : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
