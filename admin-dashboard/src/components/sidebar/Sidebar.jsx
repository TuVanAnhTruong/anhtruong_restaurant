import React, { useContext } from "react";
import "./sidebar.scss";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import CircleNotificationsOutlinedIcon from "@mui/icons-material/CircleNotificationsOutlined";
import SettingsSystemDaydreamOutlinedIcon from "@mui/icons-material/SettingsSystemDaydreamOutlined";
import SettingsIcon from "@mui/icons-material/Settings";
import PsychologyIcon from "@mui/icons-material/Psychology";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import LogoutIcon from "@mui/icons-material/Logout";
import { Link } from "react-router-dom";
import { DarkModeContext } from "../../context/darkModeContext";
import CategoryIcon from "@mui/icons-material/Category";
import TableRestaurantOutlinedIcon from "@mui/icons-material/TableRestaurantOutlined";
import BookOnlineOutlinedIcon from "@mui/icons-material/BookOnlineOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import BadgeIcon from "@mui/icons-material/Badge";
// ⭐ ADD: i18n
import { useTranslation } from "react-i18next";

const Sidebar = () => {
  const { dispatch } = useContext(DarkModeContext);

  // ⭐ ADD: lấy hàm t()
  const { t } = useTranslation();

  return (
    <div className="sidebar">
      <div className="top">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span className="logo">Admin MyApp</span>
        </Link>
      </div>
      <hr />
      <div className="center">
        <ul>
          <p className="title">{t("main")}</p>
          <Link to="/" style={{ textDecoration: "none" }}>
            <li>
              <DashboardIcon className="icon" />
              <span>{t("dashboard")}</span>
            </li>
          </Link>

          <p className="title">{t("lists")}</p>

          <Link to="/users" style={{ textDecoration: "none" }}>
            <li>
              <PersonOutlineOutlinedIcon className="icon" />
              <span>{t("users")}</span>
            </li>
          </Link>

          <Link to="/staffs" style={{ textDecoration: "none" }}>
            <li>
              <BadgeIcon className="icon" />
              <span>{t("Staff")}</span>
            </li>
          </Link>

          <Link to="/products" style={{ textDecoration: "none" }}>
            <li>
              <Inventory2Icon className="icon" />
              <span>{t("products")}</span>
            </li>
          </Link>
          <Link to="/orders" style={{ textDecoration: "none" }}>
            <li>
              <BookmarkBorderOutlinedIcon className="icon" />
              <span>{t("orders")}</span>
            </li>
          </Link>
          <Link to="/category" style={{ textDecoration: "none" }}>
            <li>
              <CategoryIcon className="icon" />
              <span>{t("Category")}</span>
            </li>
          </Link>

          <p className="title">{t("Table")}</p>
          <Link to="/tables" style={{ textDecoration: "none" }}>
            <li>
              <TableRestaurantOutlinedIcon className="icon" />
              <span>{t("Table")}</span>
            </li>
          </Link>
          <Link to="/reservations" style={{ textDecoration: "none" }}>
            <li>
              <BookOnlineOutlinedIcon className="icon" />
              <span>{t("Reservations")}</span>
            </li>
          </Link>
          <Link to="/customers" style={{ textDecoration: "none" }}>
            <li>
              <SupportAgentOutlinedIcon className="icon" />
              <span>{t("Customers")}</span>
            </li>
          </Link>

          {/* <p className="title">{t("service")}</p>

          <li>
            <SettingsSystemDaydreamOutlinedIcon className="icon" />
            <span>{t("systemHealth")}</span>
          </li>

          <li>
            <PsychologyIcon className="icon" />
            <span>{t("logs")}</span>
          </li>

          <li>
            <SettingsIcon className="icon" />
            <span>{t("settings")}</span>
          </li> */}

          <p className="title">{t("user")}</p>

          <li>
            <AccountBoxIcon className="icon" />
            <span>{t("profile")}</span>
          </li>
          <li
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/login"; // điều hướng nhanh
            }}
          >
            <LogoutIcon className="icon" />
            <span>{t("logout")}</span>
          </li>
        </ul>
      </div>

      <div className="bottom">
        <div
          className="colorOption"
          onClick={() => dispatch({ type: "LIGHT" })}
        ></div>

        <div
          className="colorOption"
          onClick={() => dispatch({ type: "DARK" })}
        ></div>
      </div>
    </div>
  );
};

export default Sidebar;
