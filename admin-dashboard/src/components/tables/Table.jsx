import React, { useState, useEffect } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import axios from "axios";
import "./table.scss";

export default function TablePage() {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/tables")
      .then((res) => {
        setTables(res.data);
      })
      .catch((err) => {
        console.error("API Error:", err);
      });
  }, []);

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />

        <div className="datatableTitle">
          ALL Tables
          <Link
            to="/tables/new"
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
                <th>Table Name</th>
                <th>Status</th>
                <th style={{ width: "160px" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {tables.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.table_name}</td>
                  <td>
                    {t.status === "available" && (
                      <span className="badge bg-success">{t.status}</span>
                    )}
                    {t.status === "reserved" && (
                      <span className="badge bg-warning text-dark">
                        {t.status}
                      </span>
                    )}
                    {t.status === "occupied" && (
                      <span className="badge bg-danger">{t.status}</span>
                    )}
                  </td>

                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Link to={`/tables/${t.id}`}>
                        <button className="btn btn-primary btn-sm">Edit</button>
                      </Link>
                      <button className="btn btn-danger btn-sm">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}

              {tables.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center">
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
