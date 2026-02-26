import React from "react";

export default function Footer() {
  return (
    <footer className="footer bg-dark text-white py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div className="mb-3 mb-md-0 text-center text-md-start">
          <h5 className="mb-1 fw-bold">GOGI HOUSE</h5>
          <small>© {new Date().getFullYear()} - Thực phẩm tươi sạch</small>
        </div>

        <div className="footer-links d-flex gap-4">
          <a href="#" className="text-white text-decoration-none hover-link">
            Về chúng tôi
          </a>
          <a href="#" className="text-white text-decoration-none hover-link">
            Thực đơn
          </a>
          <a href="#" className="text-white text-decoration-none hover-link">
            Liên hệ
          </a>
        </div>
      </div>
    </footer>
  );
}
