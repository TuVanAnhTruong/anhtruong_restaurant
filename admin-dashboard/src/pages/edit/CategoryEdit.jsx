import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./ec.scss";

const CategoryEdit = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Editing category id:", categoryId); // check value
    axios
      .get(`http://localhost:8000/api/category/${categoryId}`)
      .then((res) => {
        setName(res.data.name);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        toast.error("Không thể tải thông tin danh mục!");
        setLoading(false);
      });
  }, [categoryId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:8000/api/category/${categoryId}`, {
        name: name,
      });

      toast.success("Cập nhật danh mục thành công!");
      navigate("/category");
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
            <h1>Chỉnh sửa danh mục</h1>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="bottom">
              <div className="form-container">
                <form onSubmit={handleSubmit}>
                  <div className="formInput">
                    <label>
                      Tên danh mục <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nhập tên danh mục"
                      required
                    />
                  </div>

                  <div className="button-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => navigate("/category")}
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

export default CategoryEdit;
