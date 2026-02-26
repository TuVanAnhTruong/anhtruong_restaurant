import React, { useEffect, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "./reservation.scss";

export default function Reservation() {
  const [reservations, setReservations] = useState([]);

  // Load reservations
  const fetchReservations = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/reservation");
      setReservations(res.data);
    } catch (err) {
      toast.error("Load reservation failed!");
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  // Delete reservation
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa không?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/reservation/${id}`);
      toast.success("Xóa thành công!");
      fetchReservations();
    } catch (err) {
      toast.error("Xóa thất bại!");
    }
  };

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />

        <div className="datatableTitle">
          ALL Reservations
          <Link
            to="/reservations/new"
            className="link"
            style={{ textDecoration: "none" }}
          >
            Add New
          </Link>
        </div>

        <div className="container mt-4">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Customer ID</th>
                <th>Table ID</th>
                <th>Items</th>
                <th>Guest Count</th>
                <th>Status</th>
                <th style={{ width: "160px" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {reservations.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.customer_id}</td>
                  <td>{r.table_id}</td>
                  <td>
                    {Array.isArray(r.reservation_item) &&
                    r.reservation_item.length > 0
                      ? r.reservation_item.join(", ")
                      : "Không có"}
                  </td>
                  <td>{r.guest_count}</td>

                  <td>
                    {r.status === "Pending" && (
                      <span className="badge bg-warning text-dark">
                        {r.status}
                      </span>
                    )}
                    {r.status === "confirm" && (
                      <span className="badge bg-success">{r.status}</span>
                    )}
                    {r.status === "pending" && (
                      <span className="badge bg-primary">{r.status}</span>
                    )}
                    {r.status === "cancelled" && (
                      <span className="badge bg-danger">{r.status}</span>
                    )}
                  </td>

                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Link to={`/reservations/${r.id}`}>
                        <button className="btn btn-primary btn-sm">Edit</button>
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(r.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {reservations.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
