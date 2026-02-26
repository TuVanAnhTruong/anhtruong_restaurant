import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Reservation() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    day: "",
    time: "",
    people: 2,
    note: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [reservationData, setReservationData] = useState(null); // Lưu dữ liệu đã submit

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Gửi dữ liệu lên server
      await axios.post("http://localhost:8000/api/customer", form);

      toast.success("Đặt bàn thành công!");

      // Lưu dữ liệu submit để hiển thị màn hình cảm ơn
      setReservationData(form);
      setSubmitted(true);

      // Reset form nếu muốn đặt thêm lần nữa
      setForm({
        name: "",
        phone: "",
        day: "",
        time: "",
        people: 2,
        note: "",
      });
    } catch (error) {
      toast.error("Đặt bàn thất bại. Vui lòng thử lại!");
    }
  };

  // Màn hình cảm ơn
  if (submitted && reservationData)
    return (
      <div className="card" style={{ padding: 20, marginTop: 20 }}>
        <h2>Đặt bàn thành công!</h2>
        <p>
          Cảm ơn <b>{reservationData.name}</b>. Chúng tôi đã nhận đặt chỗ cho{" "}
          <b>{reservationData.people}</b> người vào ngày{" "}
          <b>{reservationData.day}</b> lúc <b>{reservationData.time}</b>.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setReservationData(null); // reset màn hình cảm ơn
          }}
          className="btn"
        >
          Đặt bàn thêm
        </button>
      </div>
    );

  return (
    <div>
      <h1>Đặt bàn</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Họ & tên
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Số điện thoại
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Ngày
          <input
            type="date"
            name="day"
            value={form.day}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Giờ
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Số người
          <input
            type="number"
            name="people"
            value={form.people}
            onChange={handleChange}
            min="1"
          />
        </label>

        <label>
          Ghi chú
          <textarea
            name="note"
            value={form.note}
            onChange={handleChange}
          ></textarea>
        </label>

        <button className="btn" type="submit">
          Xác nhận đặt
        </button>
      </form>
    </div>
  );
}
