import { useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useNavigate } from "react-router-dom";
import "./ns.scss";
import { toast } from "react-toastify";
import axios from "axios";

export default function NewStaff() {
  const [formData, setFormData] = useState({
    user_id: "",
    name: "",
    position: "Phục vụ",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.user_id) {
      toast.error("User ID không được để trống");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/staff", {
        user_id: formData.user_id,
        position: formData.position.toLowerCase(),
      });

      toast.success("Thêm nhân viên thành công");

      setTimeout(() => {
        navigate("/staffs");
      }, 1200);
    } catch (err) {
      toast.error("Thêm nhân viên thất bại");
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <h1>Add New Staff</h1>

        <div className="bottom">
          <div className="right">
            <form onSubmit={handleSubmit}>
              <div className="formInput">
                <label>User ID</label>
                <input
                  type="number"
                  name="user_id"
                  placeholder="Nhập User ID"
                  value={formData.user_id}
                  onChange={handleChange}
                />
              </div>

              {/* <div className="formInput">
                <label>Tên nhân viên</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Nhập tên nhân viên"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div> */}

              <div className="formInput">
                <label>Vị trí</label>
                <select
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                >
                  <option value="Phục vụ">Phục vụ</option>
                  <option value="Thu ngân">Thu ngân</option>
                </select>
              </div>

              <button type="submit">Thêm nhân viên</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
