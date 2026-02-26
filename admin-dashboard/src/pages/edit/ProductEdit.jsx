import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./ep.scss";

const ProductEdit = () => {
  const { productId } = useParams();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    price: "",
    status: "còn",
    image: null,
  });

  const [categories, setCategories] = useState([]);

  // Lấy dữ liệu sản phẩm và category từ API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Lấy danh sách category đúng URL
        const categoryRes = await axios.get(
          "http://localhost:8000/api/category"
        );
        setCategories(categoryRes.data);

        // Lấy dữ liệu sản phẩm
        const productRes = await axios.get(
          `http://localhost:8000/api/products/${productId}`
        );
        const product = productRes.data;

        setFormData({
          name: product.name,
          category_id: product.category_id,
          price: product.price,
          status: product.status,
          image: null,
        });

        if (product.image) {
          setImagePreview(`http://localhost:8000/storage/${product.image}`);
        }

        setLoading(false);
      } catch (err) {
        console.error("API error:", err);
        toast.error("Không thể tải thông tin sản phẩm hoặc danh mục!");
        setLoading(false);
      }
    };

    fetchData();
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("category_id", formData.category_id);
    data.append("price", formData.price);
    const statusFormatted = formData.status === "còn" ? "Còn" : "Hết";
    data.append("status", statusFormatted);

    if (formData.image) {
      data.append("image", formData.image);
    }

    data.append("_method", "PUT");

    try {
      await axios.post(
        `http://localhost:8000/api/products/${productId}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Cập nhật sản phẩm thành công!");
      navigate("/products");
    } catch (err) {
      toast.error("Cập nhật thất bại!");
      console.error(err);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />

        <div className="content-wrapper">
          <div className="top">
            <h1>Chỉnh sửa sản phẩm</h1>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="bottom">
              <div className="left">
                <div className="image-preview-wrapper">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" />
                  ) : (
                    <div className="no-image">
                      <i className="bi bi-image"></i>
                      <p>Chưa có hình ảnh</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="right">
                <form onSubmit={handleSubmit}>
                  <div className="formInput">
                    <label>
                      Tên sản phẩm <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nhập tên sản phẩm"
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>
                      Danh mục <span className="required">*</span>
                    </label>
                    <select
                      name="category_id"
                      value={formData.category_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Chọn danh mục</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="formInput">
                    <label>
                      Giá <span className="required">*</span>
                    </label>
                    <div className="input-with-unit">
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Nhập giá sản phẩm"
                        min="0"
                        step="1000"
                        required
                      />
                      <span className="unit">đ</span>
                    </div>
                  </div>

                  <div className="formInput">
                    <label>
                      Trạng thái <span className="required">*</span>
                    </label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="status"
                          value="còn"
                          checked={formData.status === "còn"}
                          onChange={handleChange}
                        />
                        <span className="badge bg-success">Còn hàng</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="status"
                          value="hết"
                          checked={formData.status === "hết"}
                          onChange={handleChange}
                        />
                        <span className="badge bg-danger">Hết hàng</span>
                      </label>
                    </div>
                  </div>

                  <div className="formInput">
                    <label htmlFor="file">Hình ảnh sản phẩm</label>
                    <input
                      type="file"
                      id="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                    <small>Chấp nhận: JPG, PNG, GIF (tối đa 2MB)</small>
                  </div>

                  <div className="button-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => navigate("/products")}
                    >
                      <i className="bi bi-x-circle"></i>
                      Hủy
                    </button>
                    <button type="submit" className="btn-submit">
                      <i className="bi bi-check-circle"></i>
                      Cập nhật
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductEdit;
