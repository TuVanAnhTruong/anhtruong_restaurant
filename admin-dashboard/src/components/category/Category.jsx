import React, { useEffect, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import "./cate.scss";
export default function Category() {
  const [categories, setCategories] = useState([]);

  // Load categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/category");
      setCategories(res.data);
    } catch (err) {
      toast.error("Load category failed!");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa không?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/category/${id}`);
      toast.success("Xóa thành công!");
      fetchCategories();
    } catch (err) {
      toast.error("Xóa thất bại!");
    }
  };

  return (
    <>
      <div className="list">
        <Sidebar />
        <div className="listContainer">
          <Navbar />
          <div className="datatableTitle">
            ALL Category
            <Link
              to="/category/new"
              style={{ textDecoration: "none" }}
              className="link"
            >
              Add New
            </Link>
          </div>

          <div className="container mt-4">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th style={{ width: "160px" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id}>
                    <td>{cat.id}</td>
                    <td>{cat.name}</td>
                    <div style={{ display: "flex" }}>
                      <Link to={`/category/${cat.id}`}>
                        <button className="btn btn-primary btn-sm me-2">
                          Edit
                        </button>
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(cat.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </tr>
                ))}

                {categories.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center">
                      Không có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
