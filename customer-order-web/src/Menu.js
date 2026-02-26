import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:3001");

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
};

function Menu() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");

  // Load category + product lần đầu
  useEffect(() => {
    fetchCategories();
    fetchProducts("all");
  }, []);

  // Lấy category
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/category");
      setCategories(res.data);
    } catch (err) {
      console.error("Lỗi khi lấy category:", err);
    }
  };

  // Lấy product theo category
  const fetchProducts = async (category = "all") => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/products?category=${category}`
      );
      setProducts(res.data);
    } catch (err) {
      console.error("Lỗi khi lấy sản phẩm:", err);
    }
  };

  // Click category
  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    fetchProducts(categoryId);
  };

  // Add to cart (socket giữ nguyên)
  const handleAddItem = (item) => {
    const itemData = {
      product_id: item.id,
      name: item.name,
      timestamp: new Date(),
    };

    socket.emit("add-item-to-order", itemData);
    alert(`Đã thêm "${item.name}" vào đơn hàng!`);
  };

  return (
    <section className="menu-container">
      <header className="menu-header">
        <h2>
          <span className="script-font">Khám Phá</span>
          <br />
          THỰC ĐƠN CỦA CHÚNG TÔI
        </h2>
        <p>
          Ở một nơi rất xa, phía sau những ngọn núi chữ cái, có những câu chữ
          mộng mơ đang nghỉ ngơi.
        </p>
      </header>

      {/* CATEGORY NAV */}
      <nav className="menu-filters">
        <ul>
          <li>
            <a
              href="#"
              className={activeCategory === "all" ? "active" : ""}
              onClick={() => handleCategoryClick("all")}
            >
              Tất cả
            </a>
          </li>

          {categories.map((cat) => (
            <li key={cat.id}>
              <a
                href="#"
                className={activeCategory === cat.id ? "active" : ""}
                onClick={() => handleCategoryClick(cat.id)}
              >
                {cat.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* PRODUCT LIST */}
      <main className="product-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <img src={product.image_url} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description || ""}</p>
            <div className="price">{formatCurrency(product.price)}</div>
            <button
              className="add-to-cart-btn"
              onClick={() => handleAddItem(product)}
            >
              Thêm vào giỏ
            </button>
          </article>
        ))}
      </main>
    </section>
  );
}

export default Menu;
