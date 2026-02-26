import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./customeredit.scss";

const CustomerEdit = () => {
  const { id } = useParams(); // customer ID
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    day: "",
    time: "",
    people: "",
    note: "",
  });

  // Fetch customer detail
  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/customer/${id}`)
      .then((res) => {
        setForm({
          name: res.data.name,
          phone: res.data.phone,
          day: res.data.day,
          time: res.data.time,
          people: res.data.people,
          note: res.data.note ?? "",
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        toast.error("Không thể tải thông tin khách hàng!");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:8000/api/customer/${id}`, form);

      toast.success("Cập nhật khách hàng thành công!");
      navigate("/customers");
    } catch (err) {
      toast.error("Cập nhật thất bại!");
      console.error(err);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />

        <div className="content-wrapper">
          <div className="top">
            <h1>Chỉnh sửa khách hàng</h1>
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
                    <label>Tên khách hàng *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Số điện thoại *</label>
                    <input
                      type="text"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Ngày *</label>
                    <input
                      type="date"
                      name="day"
                      value={form.day}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Giờ *</label>
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Số lượng người *</label>
                    <input
                      type="number"
                      name="people"
                      value={form.people}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Ghi chú</label>
                    <textarea
                      name="note"
                      value={form.note}
                      onChange={handleChange}
                      rows="3"
                    ></textarea>
                  </div>

                  <div className="button-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => navigate("/customers")}
                    >
                      <i className="bi bi-x-circle"></i> Hủy
                    </button>

                    <button type="submit" className="btn-submit">
                      <i className="bi bi-check-circle"></i> Cập nhật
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
};

export default CustomerEdit;
