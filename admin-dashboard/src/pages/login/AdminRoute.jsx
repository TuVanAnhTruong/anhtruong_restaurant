import { Navigate, Outlet } from "react-router-dom";

export default function AdminRoute() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  console.log("ROLE CHECK:", role);

  if (!token) return <Navigate to="/login" replace />;

  if (role !== "admin") return <Navigate to="/login" replace />;

  return <Outlet />;
}
