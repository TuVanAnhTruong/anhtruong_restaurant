import React, { useEffect, useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import "../category/cate.scss";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [showDetail, setShowDetail] = useState(null);

  // GET orders từ API
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/orders");
      const data = await res.json();

      // Format lại đúng UI
      const formatted = data.map((order) => ({
        id: order.id,
        table_id: order.table_id,
        total_amount: order.total_amount,
        final_amount: order.final_amount, // 🔥 THÊM
        discount_amount: order.discount_amount,
        status: order.status,

        items:
          order.items?.map((item) => ({
            id: item.id,
            product_name: item.product?.name || "Unknown",
            quantity: item.quantity,
            price: item.price,
          })) || [],
      }));

      setOrders(formatted);
    } catch (error) {
      console.error(error);
      toast.error("Không thể tải danh sách đơn hàng!");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Delete order
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa đơn hàng này không?")) return;

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/orders/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error();

      toast.success("Xóa thành công!");
      fetchOrders(); // Load lại danh sách
    } catch {
      toast.error("Xóa thất bại!");
    }
  };

  // Toggle chi tiết
  const handleShowDetail = (orderId) => {
    setShowDetail(showDetail === orderId ? null : orderId);
  };

  // Format tiền
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);

  // Badge status
  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: "Chờ xử lý", class: "warning" },
      cooking: { label: "Đang chế biến", class: "primary" },
      done: { label: "Hoàn thành", class: "success" },
      paid: { label: "Đã thanh toán", class: "info" },
    };
    return statusMap[status] || { label: status, class: "secondary" };
  };

  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <div className="datatableTitle">
          ALL Orders
          <Link
            to="/orders/new"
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
                <th>Table ID</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th style={{ width: "200px" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => {
                const statusInfo = getStatusBadge(order.status);

                return (
                  <React.Fragment key={order.id}>
                    <tr>
                      <td>{order.id}</td>
                      <td>Bàn {order.table_id}</td>
                      <td>
                        {formatCurrency(
                          order.final_amount ?? order.total_amount
                        )}
                      </td>

                      <td>
                        <span className={`badge bg-${statusInfo.class}`}>
                          {statusInfo.label}
                        </span>
                      </td>

                      <td>
                        <div style={{ display: "flex", gap: "5px" }}>
                          <button
                            className="btn btn-info btn-sm"
                            onClick={() => handleShowDetail(order.id)}
                          >
                            {showDetail === order.id ? "Hide" : "Show"}
                          </button>

                          <Link to={`/orders/${order.id}`}>
                            <button className="btn btn-primary btn-sm">
                              Edit
                            </button>
                          </Link>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(order.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>

                    {showDetail === order.id && (
                      <tr>
                        <td colSpan="5" style={{ backgroundColor: "#f8f9fa" }}>
                          <h6 className="mb-3">
                            Chi tiết đơn hàng #{order.id}
                          </h6>

                          <table className="table table-sm table-bordered mb-0">
                            <thead className="table-dark">
                              <tr>
                                <th>STT</th>
                                <th>Tên món</th>
                                <th>Số lượng</th>
                                <th>Đơn giá</th>
                                <th>Thành tiền</th>
                              </tr>
                            </thead>

                            <tbody>
                              {order.items.map((item, idx) => (
                                <tr key={item.id}>
                                  <td>{idx + 1}</td>
                                  <td
                                    style={{
                                      color: "black",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    {item.product?.id} - {item.product_name}
                                  </td>

                                  <td className="text-center">
                                    {item.quantity}
                                  </td>
                                  <td>{formatCurrency(item.price)}</td>

                                  <td>
                                    <strong>
                                      {formatCurrency(
                                        item.price * item.quantity
                                      )}
                                    </strong>
                                  </td>
                                </tr>
                              ))}

                              <tr className="table-secondary">
                                <td colSpan="4" className="text-end">
                                  <strong>Tổng cộng:</strong>
                                </td>
                                <td>
                                  <strong>
                                    {formatCurrency(order.total_amount)}
                                  </strong>
                                </td>
                              </tr>
                              {order.discount_amount > 0 && (
                                <tr className="table-warning">
                                  <td colSpan="4" className="text-end">
                                    <strong>Giảm giá:</strong>
                                  </td>
                                  <td>
                                    <strong>
                                      - {formatCurrency(order.discount_amount)}
                                    </strong>
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">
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
