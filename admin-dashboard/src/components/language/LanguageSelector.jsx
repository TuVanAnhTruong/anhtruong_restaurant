import React, { useState } from "react";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import { useTranslation } from "react-i18next";

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  // hiện tên hiển thị (English/Vietnamese)
  const current = i18n.language === "vi" ? "Vietnamese" : "English";

  const changeLang = (value) => {
    const langCode = value === "Vietnamese" ? "vi" : "en";
    i18n.changeLanguage(langCode);
    localStorage.setItem("appLanguage", langCode); // lưu lựa chọn
    setOpen(false);
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div
        className="item"
        style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
        onClick={() => setOpen(!open)}
      >
        <LanguageOutlinedIcon className="icon" />
        <span style={{ marginLeft: 8 }}>{current}</span>
      </div>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            right: 0,
            background: "white",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: 8,
            marginTop: 8,
            zIndex: 1000,
            minWidth: 140,
          }}
        >
          <div
            style={{ padding: 10, cursor: "pointer" }}
            onClick={() => changeLang("English")}
          >
            English
          </div>
          <div
            style={{ padding: 10, cursor: "pointer" }}
            onClick={() => changeLang("Vietnamese")}
          >
            Vietnamese
          </div>
        </div>
      )}
    </div>
  );
}
