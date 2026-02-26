import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import "./te.scss";

const TableEdit = () => {
  const { id } = useParams(); // table id
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [tableName, setTableName] = useState("");
  const [status, setStatus] = useState("available");

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/tables/${id}`)
      .then((res) => {
        setTableName(res.data.table_name);
        setStatus(res.data.status);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API error:", err);
        toast.error("Không thể tải thông tin bàn!");
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:8000/api/tables/${id}`, {
        table_name: tableName,
        status: status,
      });

      toast.success("Cập nhật bàn thành công!");
      navigate("/tables");
    } catch (err) {
      console.error(err);
      toast.error("Cập nhật thất bại!");
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />

        <div className="content-wrapper">
          <div className="top">
            <h1>Chỉnh sửa bàn</h1>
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
                  {/* Table name */}
                  <div className="formInput">
                    <label>
                      Tên bàn <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      value={tableName}
                      onChange={(e) => setTableName(e.target.value)}
                      placeholder="Nhập tên bàn"
                      required
                    />
                  </div>

                  {/* Status */}
                  <div className="formInput">
                    <label>Trạng thái</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="available">Available</option>
                      <option value="reserved">Reserved</option>
                      <option value="occupied">Occupied</option>
                    </select>
                  </div>

                  <div className="button-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => navigate("/tables")}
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

export default TableEdit;
