import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import "./customer.scss";

export default function Customer() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gọi API lấy danh sách
  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/customer");
      setCustomers(res.data); // Laravel trả JSON -> lấy trực tiếp
    } catch (err) {
      console.error(err);
      toast.error("Không thể tải dữ liệu khách hàng!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa khách hàng này không?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/customer/${id}`);
      setCustomers(customers.filter((customer) => customer.id !== id));
      toast.success("Xóa thành công!");
    } catch (err) {
      console.error(err);
      toast.error("Không thể xóa!");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN");
  };

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <div className="datatableTitle">
          ALL Customers Booking
          <Link to="/customer/new" className="link">
            Add New
          </Link>
        </div>

        <div className="container mt-4">
          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : (
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Day</th>
                  <th>Time</th>
                  <th>People</th>
                  <th>Note</th>
                  <th style={{ width: "160px" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {customers.length > 0 ? (
                  customers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.id}</td>
                      <td>{customer.name}</td>
                      <td>{customer.phone}</td>
                      <td>{formatDate(customer.day)}</td>
                      <td>{customer.time}</td>
                      <td>{customer.people}</td>
                      <td>{customer.note || "—"}</td>
                      <td>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <Link to={`/customers/${customer.id}`}>
                            <button className="btn btn-primary btn-sm">
                              Edit
                            </button>
                          </Link>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(customer.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center">
                      Không có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}

          <div className="mt-3 text-muted">
            <small>Tổng số khách hàng: {customers.length}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
