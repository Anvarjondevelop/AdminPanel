import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import DashboardComponent from "./Dashboard/dashboard";
import CustomersComponent from "./Customers/customers.jsx";
import ProductsComponent from "./Products/products.jsx";
import SettingsComponent from "./Settings/settings.jsx";
import CategoriesComponent from "./Categories/categories.jsx";
import AdminsComponent from "./Admins/admins.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<DashboardComponent />} />
      <Route path="/dashboard" element={<DashboardComponent />} />
      <Route path="/customers" element={<CustomersComponent />} />
      <Route path="/products" element={<ProductsComponent />} />
      <Route path="/settings" element={<SettingsComponent />} />
      <Route path="/categories" element={<CategoriesComponent />} />
      <Route path="/admins" element={<AdminsComponent />} />
    </Routes>
  </BrowserRouter>
);
