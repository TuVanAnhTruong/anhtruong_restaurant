import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { fetchProducts } from "../../api/product";
import { fetchCategories } from "../../api/category";

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();

  // Lấy danh sách category từ backend
  useEffect(() => {
    fetchCategories().then((data) => {
      setCategories([{ id: "all", name: "Tất cả" }, ...data]);
      setSelectedCategory("all");
    });
  }, []);

  // Lấy products theo category
  useEffect(() => {
    setLoading(true);
    fetchProducts(selectedCategory)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  return (
    <div
      className="container-fluid"
      style={{ maxWidth: "1400px", padding: "20px" }}
    >
      <h1 className="mb-4">Menu</h1>

      <div className="row g-4">
        {/* Sidebar Categories */}
        <div className="col-auto" style={{ width: "200px" }}>
          <div className="position-sticky" style={{ top: "20px" }}>
            <div className="d-flex flex-column gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`btn text-start ${
                    selectedCategory === category.id
                      ? "btn-primary"
                      : "btn-outline-secondary"
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                  style={{
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontWeight:
                      selectedCategory === category.id ? "600" : "400",
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="col">
          {loading ? (
            <div className="text-center py-5">Đang tải...</div>
          ) : products.length === 0 ? (
            <div className="text-center text-muted py-5">
              <p className="mb-0">Không có sản phẩm nào trong danh mục này</p>
            </div>
          ) : (
            <div className="row g-4">
              {products.map((p) => (
                <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <ProductCard product={p} onAdd={addToCart} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
