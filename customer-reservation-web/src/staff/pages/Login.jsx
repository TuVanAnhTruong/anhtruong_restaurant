import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function GogiStaffLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      toast.error("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (username === "staff" && password === "gogi2024") {
        toast.success("Đăng nhập thành công!");
        navigate("/staff");
      } else {
        toast.error("Tên đăng nhập hoặc mật khẩu không đúng");
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        minHeight: "100vh",
      }}
    >
      {/* Bootstrap CSS CDN */}
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div
              className="card shadow-lg border-0"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body p-5">
                {/* Logo & Title */}
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        borderRadius: "20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                        fontSize: "36px",
                        color: "white",
                        fontWeight: "bold",
                      }}
                    >
                      G
                    </div>
                  </div>
                  <h3 className="fw-bold mb-1" style={{ color: "#2d3748" }}>
                    Gogi Restaurant
                  </h3>
                  <p className="text-muted mb-0">
                    Đăng nhập hệ thống nhân viên
                  </p>
                </div>

                {/* Error Alert */}
                {error && (
                  <div
                    className="alert alert-danger alert-dismissible fade show"
                    role="alert"
                  >
                    <small>{error}</small>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setError("")}
                      style={{ fontSize: "10px" }}
                    ></button>
                  </div>
                )}

                {/* Login Form */}
                <div>
                  <div className="mb-3">
                    <label
                      className="form-label fw-semibold"
                      style={{ fontSize: "14px", color: "#4a5568" }}
                    >
                      Tên đăng nhập
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Nhập tên đăng nhập"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleLogin(e)}
                      style={{
                        borderRadius: "10px",
                        border: "2px solid #e2e8f0",
                        fontSize: "15px",
                      }}
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      className="form-label fw-semibold"
                      style={{ fontSize: "14px", color: "#4a5568" }}
                    >
                      Mật khẩu
                    </label>
                    <div className="position-relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control form-control-lg"
                        placeholder="Nhập mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleLogin(e)}
                        style={{
                          borderRadius: "10px",
                          border: "2px solid #e2e8f0",
                          fontSize: "15px",
                          paddingRight: "45px",
                        }}
                        disabled={loading}
                      />
                      <button
                        type="button"
                        className="btn btn-link position-absolute"
                        style={{
                          right: "10px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          textDecoration: "none",
                          color: "#718096",
                          padding: "0",
                        }}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={loading}
                      >
                        {showPassword ? "🙈" : "👁️"}
                      </button>
                    </div>
                  </div>

                  <div className="mb-3 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="rememberMe"
                      style={{ borderRadius: "4px" }}
                    />
                    <label
                      className="form-check-label"
                      htmlFor="rememberMe"
                      style={{ fontSize: "14px", color: "#4a5568" }}
                    >
                      Ghi nhớ đăng nhập
                    </label>
                  </div>

                  <button
                    type="button"
                    className="btn btn-lg w-100 text-white fw-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      borderRadius: "10px",
                      border: "none",
                      padding: "12px",
                      fontSize: "16px",
                      transition: "transform 0.2s",
                    }}
                    disabled={loading}
                    onClick={handleLogin}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "translateY(-2px)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "translateY(0)")
                    }
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Đang xử lý...
                      </>
                    ) : (
                      "Đăng nhập"
                    )}
                  </button>
                </div>

                {/* Footer */}
                <div className="text-center mt-4">
                  <a
                    href="#"
                    className="text-decoration-none"
                    style={{ color: "#667eea", fontSize: "14px" }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Quên mật khẩu?
                  </a>
                </div>

                <div
                  className="text-center mt-4 pt-3"
                  style={{ borderTop: "1px solid #e2e8f0" }}
                >
                  <small className="text-muted">
                    © 2024 Gogi Restaurant. All rights reserved.
                  </small>
                </div>
              </div>
            </div>

            {/* Demo Info */}
            <div className="text-center mt-3">
              <small className="text-white bg-dark bg-opacity-50 px-3 py-2 rounded">
                Nhân viên quán GOGI
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
