import React, { useEffect, useState } from "react";
import "./home.scss";
import Sidebar from "../../components/sidebar/Sidebar";
import Navbar from "../../components/navbar/Navbar";
import Widget from "../../components/widget/Widget";
import Featured from "../../components/featured/Featured";
import Chart from "../../components/chart/Chart";
import axios from "axios";

const Home = () => {
  const [stats, setStats] = useState(null);
  const [dailyRevenue, setDailyRevenue] = useState(null);
  const [staffRevenue, setStaffRevenue] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [rangeRevenue, setRangeRevenue] = useState(null);
  const [staffDailyRevenue, setStaffDailyRevenue] = useState({});
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);

    fetchRevenueByDate(today);
  }, []);

  const fetchRevenueByRange = async () => {
    if (!fromDate || !toDate) return;

    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/admin/revenue/range",
        {
          params: {
            from: fromDate,
            to: toDate,
          },
        }
      );
      setRangeRevenue(res.data);
    } catch (err) {
      console.error("Lỗi lấy doanh thu theo khoảng", err);
    }
  };
  const fetchStaffRevenueByRange = async () => {
    if (!fromDate || !toDate) return;

    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/reports/revenue-by-staff-range",
        {
          params: {
            from: fromDate,
            to: toDate,
          },
        }
      );

      setStaffDailyRevenue(res.data);
    } catch (err) {
      console.error("Lỗi lấy doanh thu nhân viên theo khoảng", err);
    }
  };

  // 🔹 Doanh thu theo ngày
  const fetchRevenueByDate = async (date) => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/admin/revenue/date`,
        { params: { date } }
      );
      setDailyRevenue(res.data);
    } catch (err) {
      console.error("Lỗi lấy doanh thu ngày", err);
    }
  };

  // 🔹 Doanh thu theo nhân viên
  const fetchRevenueByStaff = async (date) => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/reports/revenue-by-staff",
        { params: { date } }
      );
      setStaffRevenue(res.data); // ⚠️ KHÔNG .data
    } catch (err) {
      console.error("Lỗi lấy doanh thu theo nhân viên", err);
    }
  };

  // 🔹 Dashboard tổng
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/admin/dashboard"
        );
        setStats(res.data);
      } catch (err) {
        console.error("Lỗi load dashboard", err);
      }
    };

    fetchStats();
  }, []);

  if (!stats) return null;

  return (
    <div className="home">
      <Sidebar />
      <div className="homeContainer">
        <Navbar />
        {/* ===== WIDGET ===== */}
        <div className="widgets">
          <Widget type="user" value={stats.users} />
          <Widget type="order" value={stats.orders} />
          <Widget type="erarning" value={stats.earnings} />
          <Widget type="balance" value={stats.balance} />
          {dailyRevenue && (
            <p style={{ marginTop: 10 }}>
              📅 Doanh thu ngày <b>{dailyRevenue.date}</b> :
              <b> {Number(dailyRevenue.revenue).toLocaleString()} đ</b>
            </p>
          )}
        </div>
        {/* ===== CHỌN KHOẢNG NGÀY ===== */}
        <div style={{ margin: "20px 0" }}>
          <label>📆 Từ ngày: </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />

          <span style={{ margin: "0 10px" }}>→</span>

          <label>Đến ngày: </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />

          <button
            onClick={() => {
              fetchRevenueByRange();
              fetchStaffRevenueByRange();
            }}
            style={{
              marginLeft: 10,
              padding: "4px 10px",
              cursor: "pointer",
            }}
          >
            Xem
          </button>
          {/* ===== DOANH THU NHÂN VIÊN THEO NGÀY (KHOẢNG) ===== */}
          {Object.keys(staffDailyRevenue).length > 0 && (
            <div style={{ marginTop: 30 }}>
              <h3>📊 Doanh thu nhân viên theo ngày</h3>

              {Object.entries(staffDailyRevenue).map(([date, staffs]) => (
                <div key={date} style={{ marginBottom: 25 }}>
                  <h4>📅 {date}</h4>

                  <table className="revenue-table">
                    <thead>
                      <tr>
                        <th>Nhân viên</th>
                        <th>Số bill</th>
                        <th>Doanh thu</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staffs.map((item) => (
                        <tr key={item.staff_id}>
                          <td>{item.staff?.user?.name || "Không rõ"}</td>
                          <td>{item.total_bill}</td>
                          <td>
                            {Number(item.total_revenue).toLocaleString()} đ
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}

          {rangeRevenue && (
            <p style={{ marginTop: 10 }}>
              💰 Doanh thu từ <b>{rangeRevenue.from}</b> đến{" "}
              <b>{rangeRevenue.to}</b> :
              <b> {Number(rangeRevenue.revenue).toLocaleString()} đ</b>
            </p>
          )}
        </div>

        {/* ===== CHỌN NGÀY ===== */}
        {/* <div style={{ margin: "20px 0" }}>
          <label>📅 Chọn ngày xem doanh thu: </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              const date = e.target.value;
              setSelectedDate(date);
              fetchRevenueByDate(date);
              fetchRevenueByStaff(date);
            }}
          />

          {dailyRevenue && (
            <p style={{ marginTop: 10 }}>
              Doanh thu ngày <b>{dailyRevenue.date}</b> :
              <b> {Number(dailyRevenue.revenue).toLocaleString()} đ</b>
            </p>
          )}
        </div> */}
        {/* ===== DOANH THU NHÂN VIÊN ===== */}
        {/* {staffRevenue.length > 0 && (
          <div style={{ marginTop: 30 }}>
            <h3>👨‍💼 Doanh thu theo nhân viên</h3>

            <table className="revenue-table">
              <thead>
                <tr>
                  <th>Nhân viên</th>
                  <th>Số bill</th>
                  <th>Doanh thu</th>
                </tr>
              </thead>
              <tbody>
                {staffRevenue.map((item) => (
                  <tr key={item.staff_id}>
                    <td>{item.staff?.user?.name || "Không rõ"}</td>
                    <td>{item.total_bill}</td>
                    <td>{Number(item.total_revenue).toLocaleString()} đ</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )} */}
        {/* ===== BIỂU ĐỒ ===== */}
        <div className="charts">
          <Featured />
          <Chart title="Doanh thu tháng gần nhất" aspect={2 / 1} />
        </div>
      </div>
    </div>
  );
};

export default Home;
