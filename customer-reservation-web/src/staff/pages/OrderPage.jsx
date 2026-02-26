import React, { useState } from "react";
import "../../order.css";
import heo from "../../customer/images/heo.webp";
import bo from "../../customer/images/bo.webp";
import ga from "../../customer/images/ga.jpg";
import comtron from "../../customer/images/cach-lam-com-tron-han-quoc-1.jpg";

export default function OrderPage() {
  // Mock sản phẩm
  const products = [
    { id: 1, name: "Bò nướng", price: 169000, image: bo },
    { id: 2, name: "Gà nướng", price: 129000, image: ga },
    { id: 3, name: "Sườn heo BBQ", price: 149000, image: heo },
    { id: 4, name: "Cơm trộn", price: 89000, image: comtron },
  ];

  const [order, setOrder] = useState([]);

  // Thêm món được chọn
  const addToOrder = (product) => {
    const exist = order.find((item) => item.id === product.id);

    if (exist) {
      setOrder(
        order.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setOrder([...order, { ...product, qty: 1 }]);
    }
  };

  // Xóa món
  const removeItem = (id) => {
    setOrder(order.filter((item) => item.id !== id));
  };

  // Tăng giảm số lượng
  const updateQty = (id, amount) => {
    setOrder(
      order
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {/* LEFT --- PRODUCT LIST */}
        <div className="col-md-7 border-end">
          <h3 className="fw-bold mb-3">Chọn món</h3>

          <div className="row g-3">
            {products.map((p) => (
              <div key={p.id} className="col-6 col-md-4 col-lg-3">
                <div className="product-card" onClick={() => addToOrder(p)}>
                  <img src={p.image} alt={p.name} />
                  <h6>{p.name}</h6>
                  <p className="price">{p.price.toLocaleString()} đ</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT --- ORDER LIST */}
        <div className="col-md-5">
          <h3 className="fw-bold mb-3">Order hiện tại</h3>

          {order.length === 0 ? (
            <p className="text-muted">Chưa có món nào được chọn...</p>
          ) : (
            <div className="order-list">
              {order.map((item) => (
                <div className="order-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="info">
                    <h6>{item.name}</h6>
                    <p>{item.price.toLocaleString()} đ</p>

                    <div className="qty-box">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>

                  <div className="total d-flex flex-column align-items-end">
                    <span>{(item.qty * item.price).toLocaleString()} đ</span>
                    <button
                      className="delete-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}

              {/* Tổng tiền */}
              <div className="final-total">
                <h5>
                  Tổng cộng:{" "}
                  {order
                    .reduce((sum, i) => sum + i.qty * i.price, 0)
                    .toLocaleString()}{" "}
                  đ
                </h5>
              </div>

              <button className="btn btn-success w-100 mt-3">
                Xác nhận Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
