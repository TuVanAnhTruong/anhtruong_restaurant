import React from "react";
import "../../table.css";
import { Link } from "react-router-dom";

export default function TableSelect() {
  const tables = [
    { id: 1, name: "Bàn 1", status: "available" },
    { id: 2, name: "Bàn 2", status: "available" },
    { id: 3, name: "Bàn 3", status: "available" },
    { id: 4, name: "Bàn 4", status: "available" },
    { id: 5, name: "Bàn 5", status: "reserved" },
    { id: 6, name: "Bàn 6", status: "occupied" },
  ];

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4 text-center">Chọn bàn</h2>

      <div className="row g-4 justify-content-center">
        {tables.map((table) => (
          <div key={table.id} className="col-6 col-md-3 col-lg-2">
            <div
              className={`table-box ${table.status}`}
              onClick={() => console.log("Chọn:", table)}
            >
              <Link to="/staff/order_page" className="link-no-underline">
                <h5>{table.name}</h5>
              </Link>

              <small className="status-text">
                {table.status === "available" && "Trống"}
                {table.status === "occupied" && "Đang phục vụ"}
                {table.status === "reserved" && "Đã đặt trước"}
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
