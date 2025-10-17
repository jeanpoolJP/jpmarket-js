// Path: src/App.jsx

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductsAdminPage from "./pages/admin/products";
import CreateProductPage from "@/pages/admin/products/create";
import EditProductPage from "@/pages/admin/products/edit";
import Register from "./pages/auth/register";
import CategoriesList from "./pages/admin/categories/index.jsx";
import CreateCategory from "./pages/admin/categories/create";
import EditCategory from "./pages/admin/categories/edit";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/auth/login";
import Cart from "./pages/Cart";

function App() {
  return (
    <Routes>
      {/* 🏠 Página principal para clientes */}
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      
      {/* 👑 Sección del administrador */}
      <Route path="/admin/products" element={<ProductsAdminPage />} />
      <Route path="/admin/products/create" element={<CreateProductPage />} />
      <Route path="/admin/products/edit/:id" element={<EditProductPage />} />
      <Route path="/admin/categories" element={<CategoriesList />} />
      <Route path="/admin/categories/create" element={<CreateCategory />} />
      <Route path="/admin/categories/edit/:id" element={<EditCategory />} />

      {/* 👤 Página de registro de usuarios */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
