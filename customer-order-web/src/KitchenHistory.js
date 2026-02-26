import React, { useEffect, useState } from "react";
import axios from "axios";

function KitchenHistory() {
  const [items, setItems] = useState([]);

  const fetchHistory = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/kitchen/history");
    setItems(res.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatFullDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
        padding: "20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(90deg, #ff6b35 0%, #f7931e 100%)",
          padding: "20px 30px",
          borderRadius: "15px",
          marginBottom: "30px",
          boxShadow: "0 8px 20px rgba(255, 107, 53, 0.3)",
        }}
      >
        <h1
          style={{
            margin: 0,
            color: "white",
            fontSize: "32px",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          📜 LỊCH SỬ BẾP
        </h1>
      </div>

      {/* Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              background: "linear-gradient(145deg, #2a2a2a 0%, #1f1f1f 100%)",
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)",
              border: "1px solid #3a3a3a",
              transition: "all 0.3s ease",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(255, 107, 53, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.5)";
            }}
          >
            {/* Status Badge */}
            <div
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: item.status === "done" ? "#4caf50" : "#ff9800",
                color: "white",
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              {item.status === "done" ? "✅ Đã nấu xong" : "🍽 Đã ra món"}
            </div>

            {/* Product Name */}
            <h3
              style={{
                color: "white",
                fontSize: "18px",
                fontWeight: "bold",
                marginTop: "10px",
                marginBottom: "15px",
                paddingRight: "120px",
                lineHeight: "1.4",
              }}
            >
              {item.product.name}
            </h3>

            {/* Info Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "auto auto",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              {/* Table */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#ff6b35",
                  padding: "8px 12px",
                  borderRadius: "8px",
                }}
              >
                <span style={{ fontSize: "16px" }}>🍽️</span>
                <div>
                  <div
                    style={{
                      color: "#ffd700",
                      fontSize: "11px",
                      fontWeight: "bold",
                    }}
                  >
                    Bàn:
                  </div>
                  <div
                    style={{
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.order.table.table_name}
                  </div>
                </div>
              </div>

              {/* Quantity */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#2196f3",
                  padding: "8px 12px",
                  borderRadius: "8px",
                }}
              >
                <span style={{ fontSize: "16px" }}>🔢</span>
                <div>
                  <div
                    style={{
                      color: "#b3e5fc",
                      fontSize: "11px",
                      fontWeight: "bold",
                    }}
                  >
                    SL:
                  </div>
                  <div
                    style={{
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.quantity}
                  </div>
                </div>
              </div>

              {/* Status Icon */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#4caf50",
                  padding: "8px 12px",
                  borderRadius: "8px",
                }}
              >
                <span style={{ fontSize: "16px" }}>✅</span>
                <div>
                  <div
                    style={{
                      color: "#c8e6c9",
                      fontSize: "11px",
                      fontWeight: "bold",
                    }}
                  >
                    Đã
                  </div>
                  <div
                    style={{
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "bold",
                    }}
                  >
                    nấu xong
                  </div>
                </div>
              </div>

              {/* Time */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#ff4081",
                  padding: "8px 12px",
                  borderRadius: "8px",
                }}
              >
                <span style={{ fontSize: "16px" }}>⏰</span>
                <div>
                  <div
                    style={{
                      color: "white",
                      fontSize: "13px",
                      fontWeight: "bold",
                    }}
                  >
                    {formatDate(item.updated_at)}
                  </div>
                  <div style={{ color: "#ffcdd2", fontSize: "10px" }}>
                    {formatFullDate(item.updated_at)}
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Line */}
            <div
              style={{
                height: "3px",
                background: "linear-gradient(90deg, #ff6b35, transparent)",
                marginTop: "15px",
                borderRadius: "2px",
              }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default KitchenHistory;
