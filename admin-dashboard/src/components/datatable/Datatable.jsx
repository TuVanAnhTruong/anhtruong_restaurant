import React, { useState, useEffect } from "react";
import "./datatable.scss";

import { DataGrid } from "@mui/x-data-grid";
import { userColumns } from "../../datatableresource.js";
import { Link } from "react-router-dom";
import axios from "axios";

const Datatable = () => {
  const [data, setData] = useState([]);

  // --- CALL API ---
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/users")
      .then((res) => {
        setData(res.data); // nhận từ DB
      })
      .catch((err) => {
        console.error("API error:", err);
      });
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:8000/api/users/${id}`)
      .then(() => {
        setData(data.filter((item) => item.id !== id));
      })
      .catch((err) => {
        console.error("Delete error:", err);
      });
  };

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <div className="cellAction">
            <Link
              to={`/users/${params.row.id}`}
              style={{ textDecoration: "none" }}
            >
              <div className="viewButton">Edit</div>
            </Link>
            <div
              className="deleteButton"
              onClick={() => handleDelete(params.row.id)}
            >
              Delete
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <div className="datatable">
      <div className="datatableTitle">
        ALL USER
        <Link
          to="/users/new"
          style={{ textDecoration: "none" }}
          className="link"
        >
          Add New
        </Link>
      </div>

      <DataGrid
        className="datagrid"
        rows={data}
        columns={userColumns.concat(actionColumn)}
        pageSize={5}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
      />
    </div>
  );
};

export default Datatable;
