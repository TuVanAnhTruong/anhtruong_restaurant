import React, { useState } from "react";
import "../../card.css";
export default function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1);

  const decrease = () => {
    if (qty > 1) setQty(qty - 1);
  };

  const increase = () => {
    setQty(qty + 1);
  };

  return (
    <div className="card">
      <img src={product.image_url} alt={product.name} />

      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">{product.price.toLocaleString()} đ</p>
        <p className="desc">{product.description}</p>

        <div className="card-actions">
          {/* Bộ tăng giảm số lượng thay vì nút Xem */}
          {/* <div className="quantity-box">
            <button className="qty-btn" onClick={decrease}>
              -
            </button>
            <span className="qty-number">{qty}</span>
            <button className="qty-btn" onClick={increase}>
              +
            </button>
          </div> */}

          {/* <button
            className="btn"
            onClick={() => onAdd({ ...product, quantity: qty })}
          >
            Thêm vào giỏ
          </button> */}
        </div>
      </div>
    </div>
  );
}
