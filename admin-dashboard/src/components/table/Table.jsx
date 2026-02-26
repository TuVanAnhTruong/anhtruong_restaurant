import React, { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./table.scss";

const List = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/products")
      .then((res) => {
        setRows(res.data);
      })
      .catch((err) => console.error("API error:", err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xoá sản phẩm này không?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/products/${id}`);
      setRows(rows.filter((item) => item.id !== id));
      toast.success("Xoá sản phẩm thành công!");
    } catch (err) {
      toast.error("Xoá thất bại!");
      console.error(err);
    }
  };

  return (
    <>
      <div className="datatableTitle">
        ALL PRODUCT
        <Link
          to="/products/new"
          style={{ textDecoration: "none" }}
          className="link"
        >
          Add New
        </Link>
      </div>

      <TableContainer component={Paper} className="table">
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell className="tableCell">ID</TableCell>
              <TableCell className="tableCell">Product</TableCell>
              <TableCell className="tableCell">Category</TableCell>
              <TableCell className="tableCell">Price</TableCell>
              <TableCell className="tableCell">Status</TableCell>
              <TableCell className="tableCell text-center">Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>

                <TableCell className="tableCell">
                  <div className="cellWrapper">
                    <img
                      src={
                        row.image
                          ? `http://localhost:8000/storage/${row.image}`
                          : "https://via.placeholder.com/40"
                      }
                      alt=""
                      className="cellImg"
                    />
                    {row.name}
                  </div>
                </TableCell>

                <TableCell className="tableCell">{row.category_id}</TableCell>
                <TableCell className="tableCell">{row.price} đ</TableCell>

                <TableCell className="tableCell">
                  <span className={`status ${row.status}`}>{row.status}</span>
                </TableCell>

                <TableCell className="tableCell">
                  <div className="d-flex justify-content-center gap-2">
                    <Link
                      to={`/products/${row.id}`}
                      className="btn btn-sm btn-primary"
                      style={{ textDecoration: "none" }}
                    >
                      <i className="bi bi-pencil-square me-1"></i>
                      Edit
                    </Link>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(row.id)}
                    >
                      <i className="bi bi-trash me-1"></i>
                      Delete
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default List;
