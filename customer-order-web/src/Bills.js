import React from "react";
import { useEffect, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./bill.css";
const BillPrint = ({ bill, onClose }) => {
  const printedRef = useRef(false);

  // useEffect(() => {
  //   if (printedRef.current) return;

  //   printedRef.current = true;
  //   setTimeout(() => {
  //     window.print();
  //   }, 300);
  // }, []);
  useEffect(() => {
    if (printedRef.current) return;

    printedRef.current = true;

    setTimeout(() => {
      window.print();

      // 🔥 CHỖ NÀY
      setTimeout(() => {
        if (onClose) onClose(); // ← QUAY LẠI STAFF
      }, 500);
    }, 300);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };
  const discount = bill.discount_amount || 0;
  const finalTotal = bill.total_amount - discount;

  return (
    <div className="bill-overlay">
      <div className="bill">
        <h2>GOGI HOUSE</h2>
        <p>Địa chỉ: Tầng 4, Vincom Lê Văn Việt</p>
        <p>Hóa đơn thanh toán</p>

        <hr style={{ borderTop: "1px dashed #000" }} />

        <p>Bàn: {bill.table.table_name}</p>
        <p>Ngày: {new Date(bill.created_at).toLocaleString()}</p>
        <p>
          Nhân viên:{" "}
          <strong>{bill.staff?.user?.name || "Không xác định"}</strong>
        </p>

        <hr style={{ borderTop: "1px dashed #000" }} />

        {bill.items.map((item) => (
          <div className="bill-item" key={item.id}>
            <span>
              {item.product.name} x {item.quantity}
            </span>
            <span>{(item.price * item.quantity).toLocaleString()}đ</span>
          </div>
        ))}

        <hr style={{ borderTop: "1px dashed #000" }} />

        <div className="bill-summary">
          <div className="bill-row">
            <span>Tạm tính:</span>
            <span>{formatCurrency(bill.total_amount)}</span>
          </div>

          {discount > 0 && (
            <div className="bill-row">
              <span>
                Giảm giá {bill.voucher ? `(${bill.voucher.code})` : ""}
              </span>
              <span>-{formatCurrency(discount)}</span>
            </div>
          )}

          <hr style={{ borderTop: "1px dashed #000" }} />

          <div className="bill-total">
            <strong>THÀNH TIỀN</strong>
            <strong>{formatCurrency(finalTotal)}</strong>
          </div>
        </div>

        <p className="thanks">Cảm ơn quý khách ❤️</p>
        <hr style={{ borderTop: "1px dashed #000" }} />

        <div className="bill-qr">
          <QRCodeCanvas
            value={`https://yourdomain.com/bill/${bill.id}`}
            size={120}
            bgColor="#fff"
            fgColor="#000"
          />
          {/* <QRCodeCanvas
            value={`http://localhost:3000/bill/${bill.id}`}
            size={120}
            bgColor="#fff"
            fgColor="#000"
          /> */}

          <p className="qr-text">Quét QR để xem hóa đơn</p>
        </div>

        {/* <button onClick={printBill}>🖨 In hóa đơn</button>
        <button onClick={onClose}>❌ Đóng</button> */}
      </div>
    </div>
  );
};

export default BillPrint;
