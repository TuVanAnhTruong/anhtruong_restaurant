import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQty, total, clearCart } = useCart();

  if (items.length === 0)
    return (
      <div>
        <h1>Giỏ hàng</h1>
        <p>Không có sản phẩm.</p>
      </div>
    );

  return (
    <div>
      <h1>Giỏ hàng</h1>
      <div className="cart-list">
        {items.map((i) => (
          <div className="cart-item" key={i.id}>
            <img src={i.image} alt={i.name} />
            <div className="cart-item-info">
              <h3>{i.name}</h3>
              <p>{i.price.toLocaleString()} đ</p>
              <div className="qty">
                <button onClick={() => updateQty(i.id, Math.max(1, i.qty - 1))}>
                  -
                </button>
                <span>{i.qty}</span>
                <button onClick={() => updateQty(i.id, i.qty + 1)}>+</button>
              </div>
            </div>
            <div>
              <button
                className="btn btn-outline"
                onClick={() => removeFromCart(i.id)}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Tổng: {total.toLocaleString()} đ</h3>
        <div>
          <button className="btn" onClick={() => alert("Thanh toán demo")}>
            Thanh toán
          </button>
          <button className="btn btn-outline" onClick={clearCart}>
            Xóa toàn bộ
          </button>
        </div>
      </div>
    </div>
  );
}
