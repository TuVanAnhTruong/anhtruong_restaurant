import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./customeredit.scss";

export default function ReservationEdit() {
  const { reservationId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [customerId, setCustomerId] = useState("");
  const [tableId, setTableId] = useState("");
  const [tables, setTables] = useState([]);

  const [reservationItems, setReservationItems] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/reservation/${reservationId}`)
      .then((res) => {
        const data = res.data;

        setCustomerId(data.customer_id);
        setTableId(data.table_id);

        // Nếu reservation_item là array → chuyển thành chuỗi để edit
        setReservationItems(
          Array.isArray(data.reservation_item)
            ? data.reservation_item.join(", ")
            : data.reservation_item || ""
        );

        setGuestCount(data.guest_count);
        setStatus(data.status);

        setLoading(false);
      })
      .catch((err) => {
        toast.error("Không thể tải reservation!");
        setLoading(false);
      });
  }, [reservationId]);
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/tables")
      .then((res) => setTables(res.data))
      .catch(() => toast.error("Không tải được danh sách bàn"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:8000/api/reservation/${reservationId}`,
        {
          customer_id: customerId,
          table_id: tableId,
          reservation_item: reservationItems
            ? reservationItems.split(",").map((item) => item.trim())
            : [],
          guest_count: guestCount,
          status: status,
        }
      );

      toast.success("Cập nhật reservation thành công!");
      navigate("/reservations");
    } catch (err) {
      toast.error("Cập nhật thất bại!");
      console.log(err);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />

        <div className="content-wrapper">
          <div className="top">
            <h1>Chỉnh sửa Reservation</h1>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="bottom">
              <div className="form-container">
                <form onSubmit={handleSubmit}>
                  <div className="formInput">
                    <label>Customer ID</label>
                    <input
                      type="number"
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Bàn</label>
                    <select
                      value={tableId}
                      onChange={(e) => setTableId(e.target.value)}
                      required
                    >
                      <option value="">-- Chọn bàn --</option>

                      {tables.map((table) => {
                        const disabled =
                          table.status !== "available" &&
                          table.id !== Number(tableId); // giữ bàn hiện tại

                        return (
                          <option
                            key={table.id}
                            value={table.id}
                            disabled={disabled}
                          >
                            {table.table_name} ({table.status})
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="formInput">
                    <label>Reservation Items (phân cách bằng dấu phẩy)</label>
                    <input
                      type="text"
                      value={reservationItems}
                      onChange={(e) => setReservationItems(e.target.value)}
                      placeholder="Ví dụ: Coca, Pizza"
                    />
                  </div>

                  <div className="formInput">
                    <label>Số lượng khách</label>
                    <input
                      type="number"
                      value={guestCount}
                      min="1"
                      onChange={(e) => setGuestCount(e.target.value)}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Trạng thái</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      required
                    >
                      <option value="pending">Pending</option>
                      <option value="confirm">Confirm</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div className="button-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => navigate("/reservations")}
                    >
                      Hủy
                    </button>

                    <button type="submit" className="btn-submit">
                      Cập nhật
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
