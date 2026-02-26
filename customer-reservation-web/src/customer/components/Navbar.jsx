import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <nav className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          GOGI
        </Link>
        <div className="links">
          <NavLink to="/">Trang chủ</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/reservation">Đặt bàn</NavLink>
          <NavLink to="/cart">Giỏ hàng ({count})</NavLink>
        </div>
      </div>
    </nav>
  );
}
