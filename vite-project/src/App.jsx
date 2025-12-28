 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import OrderList from "./pages/OrderList";
import OrderDetails from "./pages/OrderDetails";
import InventoryDashboard from "./pages/InventoryDashboard";
import SupplierDashboard from "./pages/SupplierDashboard";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import ReturnForm from "./components/ReturnForm";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<OrderList />} />
        <Route path="/order/:id" element={<OrderDetails />} />
        <Route path="/inventory" element={<InventoryDashboard />} />
        <Route path="/suppliers" element={<SupplierDashboard />} />
        <Route path="/returns" element={<ReturnForm />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
