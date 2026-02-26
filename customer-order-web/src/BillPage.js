import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import BillPrint from "./Bills";
const BillPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/bills/${id}`)
      .then((res) => setBill(res.data))
      .catch(() => alert("Không tải được hóa đơn"));
  }, [id]);

  return (
    <>
      {bill && (
        <BillPrint
          bill={bill}
          onClose={() => {
            navigate("/staff"); // ✅ QUAY LẠI STAFF
          }}
        />
      )}
    </>
  );
};

export default BillPage;
