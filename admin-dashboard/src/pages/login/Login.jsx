import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./login.scss";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/user-login", {
        name,
        password,
      });

      // lưu token
      localStorage.setItem("token", res.data.token);

      // lưu role
      localStorage.setItem("role", res.data.data.role);

      setTimeout(() => {
        if (res.data.data.role === "admin") {
          toast.success("Đăng nhập thành công!");

          navigate("/");
        } else {
          toast.info("Tài khoản staff không có quyền vào trang admin");
          localStorage.removeItem("token");
          localStorage.removeItem("role");
        }
      }, 1200);
    } catch (error) {
      toast.error("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Admin Login</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
