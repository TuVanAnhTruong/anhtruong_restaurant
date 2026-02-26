import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./ep.scss";

const UserEdit = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    role: "staff",
    status: "active",
    avatar: null,
  });

  // Dữ liệu tĩnh cho roles
  const roles = [
    { id: "admin", name: "Quản trị viên" },
    { id: "staff", name: "Nhân viên" },
  ];

  // Lấy dữ liệu user từ API hoặc dữ liệu tĩnh
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/users/${userId}`
        );

        const user = res.data;

        setFormData({
          name: user.name || "",
          email: user.email || "",
          password: "",
          phone: user.phone || "",
          address: user.address || "",
          role: user.role || "user",
          status: user.status || "active",
          avatar: null,
        });

        if (user.avatar) {
          setAvatarPreview(`http://localhost:8000/storage/${user.avatar}`);
        }

        setLoading(false);
      } catch (err) {
        toast.error("Không lấy được dữ liệu user");
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, avatar: file });

      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);

    // Chỉ gửi password nếu user nhập mới
    if (formData.password) {
      data.append("password", formData.password);
    }

    data.append("phone", formData.phone);
    data.append("address", formData.address);
    data.append("role", formData.role);
    data.append("status", formData.status);

    if (formData.avatar) {
      data.append("avatar_file", formData.avatar);
    }

    data.append("_method", "PUT");

    try {
      await axios.post(`http://localhost:8000/api/users/${userId}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Cập nhật người dùng thành công!");
      navigate("/users");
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
            <h1>Chỉnh sửa người dùng</h1>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="bottom">
              <div className="left">
                <div className="image-preview-wrapper">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar Preview" />
                  ) : (
                    <div className="no-image">
                      <i className="bi bi-person-circle"></i>
                      <p>Chưa có avatar</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="right">
                <form onSubmit={handleSubmit}>
                  <div className="formInput">
                    <label>
                      Họ và tên <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nhập họ và tên"
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>
                      Email <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Nhập email"
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>Mật khẩu mới</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Để trống nếu không đổi mật khẩu"
                    />
                    <small>Chỉ nhập nếu muốn thay đổi mật khẩu</small>
                  </div>

                  <div className="formInput">
                    <label>
                      Số điện thoại <span className="required">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Nhập số điện thoại"
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>
                      Địa chỉ <span className="required">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Nhập địa chỉ"
                      rows="3"
                      required
                    />
                  </div>

                  <div className="formInput">
                    <label>
                      Vai trò <span className="required">*</span>
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      required
                    >
                      {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="formInput">
                    <label>
                      Trạng thái <span className="required">*</span>
                    </label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="status"
                          value="active"
                          checked={formData.status === "active"}
                          onChange={handleChange}
                        />
                        <span className="badge bg-success">Đang hoạt động</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="status"
                          value="inactive"
                          checked={formData.status === "inactive"}
                          onChange={handleChange}
                        />
                        <span className="badge bg-secondary">
                          Không hoạt động
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="formInput">
                    <label htmlFor="file">Avatar</label>
                    <input
                      type="file"
                      id="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                    />
                    <small>Chấp nhận: JPG, PNG, GIF (tối đa 2MB)</small>
                  </div>

                  <div className="button-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => navigate("/users")}
                    >
                      <i className="bi bi-x-circle"></i>
                      Hủy
                    </button>
                    <button type="submit" className="btn-submit">
                      <i className="bi bi-check-circle"></i>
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
};

export default UserEdit;
