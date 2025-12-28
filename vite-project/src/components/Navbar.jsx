import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Orders</Link>
      <Link to="/inventory">Inventory</Link>
      <Link to="/suppliers">Suppliers</Link>
      <Link to="/returns">Returns</Link>
      <Link to="/analytics">Analytics</Link>
    </nav>
  );
}
