import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./es.scss";

const StaffEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [position, setPosition] = useState("");
  const [staffInfo, setStaffInfo] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/staff/${id}`)
      .then((res) => {
        setPosition(res.data.position);
        setStaffInfo(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Không tìm thấy nhân viên!");
        navigate("/staffs");
      });
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!position) {
      toast.error("Vui lòng chọn vị trí!");
      return;
    }

    try {
      await axios.put(`http://127.0.0.1:8000/api/staff/${id}`, {
        position: position,
      });

      toast.success("Cập nhật vị trí nhân viên thành công!");
      setTimeout(() => navigate("/staffs"), 1500);
    } catch (err) {
      toast.error("Cập nhật thất bại!");
    }
  };

  if (loading) {
    return (
      <div className="new">
        <Sidebar />
        <div className="newContainer">
          <Navbar />
          <div className="loading-wrapper">
            <div className="spinner"></div>
            <p>Đang tải thông tin...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />

        <div className="edit-wrapper">
          {/* Header */}
          <div className="edit-header">
            <div className="header-content">
              <div className="icon-circle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <h1>Chỉnh sửa vị trí nhân viên</h1>
                <p className="subtitle">
                  Cập nhật vị trí làm việc của nhân viên
                </p>
              </div>
            </div>
          </div>

          {/* Card */}
          <div className="edit-card">
            {/* Info Section */}
            {staffInfo && (
              <div className="info-section">
                <h3>Thông tin nhân viên</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">ID:</span>
                    <span className="value">#{staffInfo.id}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">User ID:</span>
                    <span className="value">{staffInfo.user_id}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="edit-form">
              <div className="form-section">
                <h3>Vị trí làm việc</h3>

                <div className="position-options">
                  {/* Phục vụ */}
                  <label
                    className={`position-card ${
                      position === "phục vụ" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="position"
                      value="phục vụ"
                      checked={position === "phục vụ"}
                      onChange={(e) => setPosition(e.target.value)}
                    />
                    <div className="card-content">
                      <div className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M3 3h18v18H3zM21 9H3M21 15H3M12 3v18" />
                        </svg>
                      </div>
                      <div className="text">
                        <h4>Phục vụ</h4>
                        <p>Nhân viên phục vụ bàn</p>
                      </div>
                      <div className="checkmark">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    </div>
                  </label>

                  {/* Thu ngân */}
                  <label
                    className={`position-card ${
                      position === "thu ngân" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="position"
                      value="thu ngân"
                      checked={position === "thu ngân"}
                      onChange={(e) => setPosition(e.target.value)}
                    />
                    <div className="card-content">
                      <div className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect
                            x="1"
                            y="4"
                            width="22"
                            height="16"
                            rx="2"
                            ry="2"
                          />
                          <line x1="1" y1="10" x2="23" y2="10" />
                        </svg>
                      </div>
                      <div className="text">
                        <h4>Thu ngân</h4>
                        <p>Nhân viên thu ngân thanh toán</p>
                      </div>
                      <div className="checkmark">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Buttons */}
              <div className="button-group">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => navigate("/staffs")}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  Hủy bỏ
                </button>
                <button type="submit" className="btn-submit">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffEdit;
