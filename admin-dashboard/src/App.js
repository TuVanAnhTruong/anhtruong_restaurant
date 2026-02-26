import Home from "./pages/home/Home";
import List from "./pages/list/List";
import Login from "./pages/login/Login";
import Single from "./pages/single/Single";
import New from "./pages/new/New";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { userInputs, productInputs } from "./formSource";
import "./style/dark.scss";
import { useContext } from "react";
import { DarkModeContext } from "./context/darkModeContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Product from "./components/products/Product";
import NewProduct from "./pages/new/NewProduct";
import Category from "./components/category/Category";
import NewCategory from "./pages/new/NewCate";
import ProductEdit from "./pages/edit/ProductEdit";
import CategoryEdit from "./pages/edit/CategoryEdit";
import Customer from "./components/customer/Customer";
import TablePage from "./components/tables/Table";
import Reservation from "./components/reservation/Reservation";
import TableEdit from "./pages/edit/TableEdit";
import CustomerEdit from "./pages/edit/CustomerEdit";
import ReservationEdit from "./pages/edit/ReverEdit";
import NewTable from "./pages/new/NewTable";
import NewReservation from "./pages/new/NewReser";
import Orders from "./components/orders/Order";
import AdminRoute from "./pages/login/AdminRoute";
import Staff from "./components/staffs/Staff";
import NewStaff from "./pages/new/NewStaff";
import StaffEdit from "./pages/edit/EditStaff";
import EditUser from "./pages/edit/EditUser";
<link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
  rel="stylesheet"
/>;

function App() {
  const { darkMode } = useContext(DarkModeContext);
  return (
    <div className={darkMode ? "app dark" : "app"}>
      <BrowserRouter>
        <Routes>
          {/* LOGIN - KHÔNG BỊ CHẶN */}
          <Route path="/login" element={<Login />} />

          {/* ADMIN */}
          <Route path="/" element={<AdminRoute />}>
            <Route index element={<Home />} />

            <Route path="users">
              <Route index element={<List />} />
              <Route path="/users/:userId" element={<EditUser />} />
              <Route
                path="new"
                element={<New inputs={userInputs} title="Add New User" />}
              />
            </Route>

            <Route path="products">
              <Route index element={<Product />} />
              <Route path=":productId" element={<ProductEdit />} />
              <Route
                path="new"
                element={
                  <NewProduct inputs={productInputs} title="Add New Product" />
                }
              />
            </Route>

            <Route path="category">
              <Route index element={<Category />} />
              <Route path=":categoryId" element={<CategoryEdit />} />
              <Route
                path="new"
                element={<NewCategory title="Add New Category" />}
              />
            </Route>

            <Route path="tables">
              <Route index element={<TablePage />} />
              <Route path=":id" element={<TableEdit />} />
              <Route path="new" element={<NewTable title="Add New Table" />} />
            </Route>

            <Route path="customers">
              <Route index element={<Customer />} />
              <Route path=":id" element={<CustomerEdit />} />
              <Route
                path="new"
                element={<NewCategory title="Add New Customer" />}
              />
            </Route>

            <Route path="reservations">
              <Route index element={<Reservation />} />
              <Route path=":reservationId" element={<ReservationEdit />} />
              <Route
                path="new"
                element={<NewReservation title="Add New Reservation" />}
              />
            </Route>

            <Route path="orders" element={<Orders />} />

            <Route path="staffs">
              <Route index element={<Staff />} />
              <Route path=":id" element={<StaffEdit />} />
              <Route path="new" element={<NewStaff title="Add New Staff" />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>

      {/* Toast chạy toàn app */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
