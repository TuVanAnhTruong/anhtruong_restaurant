import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import "./np.scss";
import axios from "axios";
import { toast } from "react-toastify";

export default function NewTable() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    table_name: "",
    status: "available",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.table_name.trim()) {
      toast.error("Table name cannot be empty!");
      return;
    }

    try {
      await axios.post("http://localhost:8000/api/tables", form);
      toast.success("Table created successfully!");

      setTimeout(() => {
        navigate("/tables");
      }, 2000);
    } catch (error) {
      toast.error("Failed to create table!");
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <h1>Add New Table</h1>

        <div className="bottom">
          <div className="right">
            <form onSubmit={handleSubmit}>
              <input
                name="table_name"
                placeholder="Table Name"
                value={form.table_name}
                onChange={handleChange}
              />

              <select name="status" value={form.status} onChange={handleChange}>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="occupied">Occupied</option>
              </select>

              <button type="submit">Create</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
