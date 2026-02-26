import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { fetchProducts } from "../../api/product";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  useEffect(() => {
    fetchProducts(id).then(setProduct);
  }, [id]);
  if (!product) return <p>Đang tải...</p>;
  return (
    <div className="product-detail">
      <img src={product.image} alt={product.name} className="detail-img" />
      <div className="detail-info">
        <h1>{product.name}</h1>
        <p className="price">{product.price.toLocaleString()} đ</p>
        <p>{product.description}</p>
        <div>
          <button className="btn" onClick={() => addToCart(product, 1)}>
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  );
}
