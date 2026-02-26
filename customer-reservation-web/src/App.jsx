import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./customer/pages/Home";
import Menu from "./customer/pages/Menu";
import ProductDetail from "./customer/pages/ProductDetail";
import Reservation from "./customer/pages/Reservation";
import CartPage from "./customer/pages/CartPage";
import Navbar from "./customer/components/Navbar";
import Footer from "./customer/components/Footer";
import TableSelect from "./staff/components/TableSelect";
import OrderPage from "./staff/pages/OrderPage";
import GogiStaffLogin from "./staff/pages/Login";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<GogiStaffLogin />} />
          <Route path="/staff" element={<TableSelect />} />
          <Route path="/staff/order_page" element={<OrderPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
