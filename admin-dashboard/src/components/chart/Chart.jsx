import React, { useEffect, useState } from "react";
import "./chart.scss";
import axios from "axios";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Chart = ({ aspect, title }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/admin/revenue-month"
        );
        setData(res.data);
      } catch (err) {
        console.error("Lỗi lấy doanh thu", err);
      }
    };

    fetchRevenue();
  }, []);

  const formatMoney = (value) => {
    if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M ₫";
    if (value >= 1_000) return (value / 1_000).toFixed(0) + "K ₫";
    return value + " ₫";
  };

  return (
    <div className="chart">
      <h3 className="title">{title}</h3>

      <ResponsiveContainer width="100%" aspect={aspect}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#ff7a18" stopOpacity={0.8} />
              <stop offset="90%" stopColor="#ff7a18" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />

          <YAxis width={100} tickMargin={10} tickFormatter={formatMoney} />

          <Tooltip formatter={(value) => formatMoney(value)} />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#ff7a18"
            fill="url(#revenue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
