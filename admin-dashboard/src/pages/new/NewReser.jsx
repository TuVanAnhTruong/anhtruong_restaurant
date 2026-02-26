import { useState, useEffect } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import { useNavigate } from "react-router-dom";
import "./np.scss";
import axios from "axios";
import { toast } from "react-toastify";

export default function NewReservation() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [tables, setTables] = useState([]);

  const [form, setForm] = useState({
    customer_id: "",
    table_id: "",
    reservation_item: "",
    guest_count: "",
    status: "pending",
  });

  // Fetch customers + tables
  useEffect(() => {
    const fetchData = async () => {
      try {
        const cust = await axios.get("http://localhost:8000/api/customer");
        setCustomers(cust.data);

        const tbl = await axios.get("http://localhost:8000/api/tables");
        setTables(tbl.data);
      } catch (error) {
        toast.error("Cannot load customers or tables!");
      }
    };

    fetchData();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.customer_id || !form.table_id) {
      toast.error("Customer and Table are required!");
      return;
    }

    try {
      const dataToSend = {
        ...form,
        reservation_item: form.reservation_item
          ? JSON.parse(form.reservation_item)
          : null,
      };

      await axios.post("http://localhost:8000/api/reservation", dataToSend);

      toast.success("Reservation created!");
      setTimeout(() => navigate("/reservations"), 1000);
    } catch (err) {
      //BẮT LỖI 422
      if (err.response && err.response.status === 422) {
        const message = err.response.data?.message || "Dữ liệu không hợp lệ!";
        toast.error(message);
      } else {
        toast.error("Create reservation failed!");
      }

      console.error(err);
    }
  };

  return (
    <div className="new">
      <Sidebar />
      <div className="newContainer">
        <Navbar />
        <h1>Add New Reservation</h1>

        <div className="bottom">
          <div className="right">
            <form onSubmit={handleSubmit}>
              {/* Customer dropdown */}
              <select
                name="customer_id"
                value={form.customer_id}
                onChange={handleChange}
              >
                <option value="">-- Select Customer --</option>
                {customers.map((cust) => (
                  <option key={cust.id} value={cust.id}>
                    {cust.name}
                  </option>
                ))}
              </select>

              {/* Table dropdown */}
              <select
                name="table_id"
                value={form.table_id}
                onChange={handleChange}
              >
                <option value="">-- Select Table --</option>
                {tables.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.table_name} ({t.status})
                  </option>
                ))}
              </select>

              {/* Items (optional JSON) */}
              <textarea
                name="reservation_item"
                placeholder='Enter items JSON (optional). Example: [{"id":1,"qty":2}]'
                value={form.reservation_item}
                onChange={handleChange}
              />

              {/* Guest count */}
              <input
                type="number"
                name="guest_count"
                placeholder="Guest count"
                value={form.guest_count}
                onChange={handleChange}
              />

              {/* Status */}
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="pending">Pending</option>
                <option value="confirm">Confirm</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <button type="submit">Create Reservation</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
