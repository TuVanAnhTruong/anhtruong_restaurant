import React from "react";
import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import Datatable from "../datatable/Datatable";
import List from "../table/Table";

const Product = () => {
  return (
    <div className="list">
      <Sidebar />
      <div className="listContainer">
        <Navbar />
        <List />
      </div>
    </div>
  );
};

export default Product;
