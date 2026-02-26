import { useState, useEffect } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useNavigate } from "react-router-dom";
import "./np.scss";
import DriveFolderUploadOutlinedIcon from "@mui/icons-material/DriveFolderUploadOutlined";
import axios from "axios";
import { toast } from "react-toastify";

export default function NewProduct() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    category_id: "",
    name: "",
    price: "",
    status: "Còn",
  });

  // Fetch category list
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/category");
        setCategories(res.data);
      } catch {
        toast.error("Cannot load categories");
      }
    };

    fetchCategories();
  }, []);

  // Handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (file) formData.append("image", file);

      await axios.post("http://localhost:8000/api/products", formData);
      toast.success("Product created!");

      setTimeout(() => navigate("/products"), 1000);
    } catch (err) {
      toast.error("Create product failed!");
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <h1>Add New Product</h1>

        <div className="bottom">
          <div className="left">
            <img
              src={
                file
                  ? URL.createObjectURL(file)
                  : "https://icon-library.com/images/no-image-icon/no-image-icon-0.jpg"
              }
              alt=""
            />
          </div>

          <div className="right">
            <form onSubmit={handleSubmit}>
              <label htmlFor="file">
                Image: <DriveFolderUploadOutlinedIcon className="icon" />
              </label>

              <input
                type="file"
                id="file"
                onChange={(e) => setFile(e.target.files[0])}
                hidden
              />

              {/* Category Dropdown */}
              <select
                name="category_id"
                value={form.category_id}
                onChange={handleChange}
              >
                <option value="">-- Select Category --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                name="name"
                placeholder="Product Name"
                onChange={handleChange}
              />

              <input
                name="price"
                type="number"
                placeholder="Price"
                onChange={handleChange}
              />

              <select name="status" onChange={handleChange}>
                <option value="active">Còn</option>
                <option value="inactive">Hết</option>
              </select>

              <button>Create</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
