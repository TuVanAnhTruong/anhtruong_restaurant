import React, { useEffect, useState } from "react";
import "./featured.scss";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import axios from "axios";

const Featured = () => {
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/admin/revenue/today")
      .then((res) => {
        setRevenue(res.data.revenue);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="featured">
      <div className="top">
        <h1 className="title">Doanh thu hôm nay</h1>
        <MoreVertOutlinedIcon fontSize="small" />
      </div>

      <div className="bottom">
        <div className="featuredChart">
          <CircularProgressbar value={100} text={"Hôm nay"} strokeWidth={5} />
        </div>

        <p className="title">Total sales today</p>

        <p className="amount">
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
            minimumFractionDigits: 0,
          }).format(Number(revenue))}
        </p>

        <p className="desc">
          Doanh thu chỉ tính các đơn đã thanh toán trong ngày
        </p>

        <div className="summary">
          <div className="item">
            <div className="itemTitle">Status</div>
            <div className="itemResult positive">
              <KeyboardArrowUpIcon fontSize="small" />
              <div className="resultAmount">Live</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
