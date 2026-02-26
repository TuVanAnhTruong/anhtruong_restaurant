import React, { useEffect, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import "./staff.scss";

export default function Staff() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/staff");
      setStaffList(res.data);
    } catch (error) {
      toast.error("Không tải được danh sách nhân viên");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa nhân viên này không?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/staff/${id}`);
      toast.success("Xóa nhân viên thành công!");
      fetchStaff(); // load lại
    } catch (error) {
      toast.error("Xóa thất bại!");
    }
  };

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />

        <div className="datatableTitle">
          ALL Staff
          <Link to="/staffs/new" className="link">
            Add New
          </Link>
        </div>

        <div className="container mt-4">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>User ID</th>
                  <th>Name</th>
                  <th>Position</th>
                  <th style={{ width: "180px" }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {staffList.map((staff) => (
                  <tr key={staff.id}>
                    <td>{staff.id}</td>
                    <td>{staff.user_id}</td>
                    <td>{staff.user?.name || "N/A"}</td>
                    <td>
                      <span
                        className={`badge ${
                          staff.position === "thu ngân"
                            ? "bg-success"
                            : "bg-primary"
                        }`}
                      >
                        {staff.position}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <Link to={`/staffs/${staff.id}`}>
                          <button className="btn btn-primary btn-sm">
                            Edit
                          </button>
                        </Link>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(staff.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {staffList.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center">
                      Không có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
