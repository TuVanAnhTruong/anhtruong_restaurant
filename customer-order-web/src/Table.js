import React, { useEffect, useState } from "react";
import "./table.css";
import { Link } from "react-router-dom";
import axios from "axios";

export default function TableSelect() {
  const [tables, setTables] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/tables")
      .then((res) => setTables(res.data));
  }, []);

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4 text-center">Chọn bàn</h2>

      <div className="row g-4 justify-content-center">
        {tables.map((table) => (
          <div key={table.id} className="col-6 col-md-3 col-lg-2">
            <Link to="/staff" state={{ table }} className="link-no-underline">
              <div className={`table-box ${table.status}`}>
                <h5>{table.table_name}</h5>
                <small className="status-text">
                  {table.status === "available" && "Trống"}
                  {table.status === "occupied" && "Đang phục vụ"}
                </small>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
