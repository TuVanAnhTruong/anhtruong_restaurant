import React from "react";
import { Routes, Route } from "react-router-dom";
import Menu from "./Menu";
import Staff from "./Staff";
import "./App.css";
import TableSelect from "./Table";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PosLogin from "./Login";
import Kitchen from "./Kitchen";
import KitchenHistory from "./KitchenHistory";
import BillPage from "./BillPage";

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div>
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/table" element={<TableSelect />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/kitchen" element={<Kitchen />} />
          <Route path="/kitchen/history" element={<KitchenHistory />} />
          <Route path="/login" element={<PosLogin />} />
          <Route path="/bill/:id" element={<BillPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
