import React from "react";
import { Link } from "react-router-dom";
import anh from "../../customer/images/Buffet-GOGI.avif";
import heo from "../../customer/images/heo.webp";
import bo from "../../customer/images/bo.webp";
import ga from "../../customer/images/ga.jpg";
import comtron from "../../customer/images/cach-lam-com-tron-han-quoc-1.jpg";
import "../../home.css";
export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-left">
          <h1>Chào mừng bạn đến với GOGI</h1>
          <p>
            Hãy đặt chỗ hoặc xem menu để trải nghiệm ẩm thực Hàn Quốc tuyệt vời.
          </p>
          <div className="hero-cta">
            <Link to="/reservation" className="btn">
              Đặt bàn
            </Link>
            <Link to="/menu" className="btn btn-outline">
              Xem menu
            </Link>
          </div>
        </div>
        <div className="hero-right">
          <img src={anh} alt="Gogi food" />
        </div>
      </section>

      <section className="container my-5">
        <h2 className="mb-4 fw-bold text-center">Menu gợi ý</h2>

        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <Link to="/menu" className="text-decoration-none">
              <div className="card h-100 shadow-sm rounded-4 menu-card">
                <img
                  src={bo}
                  className="card-img-top rounded-top-4"
                  alt="meal"
                />
                <div className="card-body">
                  <h5 className="card-title">Bò nướng</h5>
                  <p className="card-text text-muted">
                    Thịt bò tươi, ướp sốt đặc biệt
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link to="/menu" className="text-decoration-none">
              <div className="card h-100 shadow-sm rounded-4 menu-card">
                <img
                  src={heo}
                  className="card-img-top rounded-top-4"
                  alt="meal"
                />
                <div className="card-body">
                  <h5 className="card-title">Thịt lợn nướng</h5>
                  <p className="card-text text-muted">
                    Sườn tẩm gia vị truyền thống
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link to="/menu" className="text-decoration-none">
              <div className="card h-100 shadow-sm rounded-4 menu-card">
                <img
                  src={ga}
                  className="card-img-top rounded-top-4"
                  alt="meal"
                />
                <div className="card-body">
                  <h5 className="card-title">Thịt gà nướng</h5>
                  <p className="card-text text-muted">
                    Giòn bên ngoài, mềm bên trong
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link to="/menu" className="text-decoration-none">
              <div className="card h-100 shadow-sm rounded-4 menu-card">
                <img
                  src={comtron}
                  className="card-img-top rounded-top-4"
                  alt="meal"
                />
                <div className="card-body">
                  <h5 className="card-title">Cơm trộn</h5>
                  <p className="card-text text-muted">
                    Thơm ngon, đầy dinh dưỡng
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
