import { useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useNavigate } from "react-router-dom";
import "./np.scss";
import axios from "axios";
import { toast } from "react-toastify";

export default function NewCategory() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Category name cannot be empty!");
      return;
    }

    try {
      await axios.post("http://localhost:8000/api/category", { name });
      toast.success("Category created!");
      setName(""); // reset input
      setTimeout(() => {
        navigate("/category");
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
        <h1>Add New Category</h1>

        <div className="bottom">
          <div className="right">
            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Category Name"
                value={name}
                onChange={handleChange}
              />
              <button type="submit">Create</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
