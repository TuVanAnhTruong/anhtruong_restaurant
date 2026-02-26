import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";

import "./kitchen.css";

const socket = io("http://localhost:3001");

function Kitchen() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const fetchKitchenItems = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/kitchen/items");
    setItems(res.data);
  };

  useEffect(() => {
    fetchKitchenItems();
    const interval = setInterval(fetchKitchenItems, 3000); // giữ nguyên auto refresh
    return () => clearInterval(interval);
  }, []);

  const startCooking = async (id) => {
    await axios.post(`http://127.0.0.1:8000/api/kitchen/items/${id}/cooking`);
    fetchKitchenItems();
  };

  // 🔥 SỬA HÀM NÀY
  const finishCooking = async (item) => {
    // 1️⃣ Update DB
    await axios.post(`http://127.0.0.1:8000/api/kitchen/items/${item.id}/done`);

    // 2️⃣ Emit socket cho staff
    socket.emit("kitchen_done", {
      order_item_id: item.id,
      order_id: item.order_id,
      table_id: item.order.table.id,
    });

    // 3️⃣ Refresh lại bếp
    fetchKitchenItems();
  };

  /* ===================== GỘP THEO BÀN ===================== */
  const groupedByTable = useMemo(() => {
    return items.reduce((acc, item) => {
      const tableName = item.order.table.table_name;

      if (!acc[tableName]) {
        acc[tableName] = [];
      }

      acc[tableName].push(item);
      return acc;
    }, {});
  }, [items]);

  return (
    <>
      <button onClick={() => navigate("/kitchen/history")}>
        📜 Xem lịch sử
      </button>

      <div className="kitchen-container">
        <h2>🔥 BẾP GOGI</h2>

        {Object.keys(groupedByTable).length === 0 && (
          <p style={{ color: "#aaa", textAlign: "center" }}>
            Không có món nào cần nấu
          </p>
        )}

        <div className="kitchen-table-list">
          {Object.entries(groupedByTable).map(([tableName, tableItems]) => (
            <div key={tableName} className="table-block">
              <h3 className="table-title">🍽 {tableName}</h3>

              {tableItems.map((item) => (
                <div key={item.id} className="kitchen-card">
                  <h4 className="food-name">{item.product.name}</h4>

                  <p>🔢 SL: {item.quantity}</p>

                  <div className={`status ${item.status}`}>
                    {item.status.toUpperCase()}
                  </div>

                  {item.status === "pending" && (
                    <button
                      className="btn-start"
                      onClick={() => startCooking(item.id)}
                    >
                      ▶ Bắt đầu nấu
                    </button>
                  )}

                  {item.status === "cooking" && (
                    <button
                      className="btn-done"
                      onClick={() => finishCooking(item)}
                    >
                      ✅ Nấu xong
                    </button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Kitchen;
