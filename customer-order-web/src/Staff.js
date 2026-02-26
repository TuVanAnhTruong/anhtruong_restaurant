import React, { useState, useEffect, useMemo } from "react";
import io from "socket.io-client";
import axios from "axios";
import BillPrint from "./Bills";
import "./staff.css";
import { useNavigate } from "react-router-dom";
const socket = io("http://localhost:3001");

function Staff() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [order, setOrder] = useState(null);
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  //const [bill, setBill] = useState(null);
  //const [showBill, setShowBill] = useState(false);
  const [voucherCode, setVoucherCode] = useState("");
  const [voucher, setVoucher] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [voucherError, setVoucherError] = useState("");
  const staff = JSON.parse(localStorage.getItem("staff"));
  const [orderVouchers, setOrderVouchers] = useState({});
  const canCancelTable = cart.length === 0 && order !== null;

  const navigate = useNavigate();

  const statusColor = {
    pending: "#6c757d", // xám
    cooking: "#ffc107", // vàng
    done: "#28a745", // xanh
    canceled: "#dc3545", // đỏ
  };

  /* ===================== API ===================== */

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/category");
      setCategories(res.data);
    } catch (err) {
      console.error("Lấy category thất bại:", err);
    }
  };

  const fetchProducts = async (category = "all") => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/products?category=${category}`
      );
      setProducts(res.data);
    } catch (err) {
      console.error("Lấy sản phẩm thất bại:", err);
    }
  };

  const fetchTables = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/tables");
      setTables(res.data);
    } catch (err) {
      console.error("Lấy bàn thất bại", err);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts("all");
    fetchTables();
  }, []);

  const applyVoucher = async () => {
    if (!voucherCode) {
      setVoucherError("Vui lòng nhập mã voucher");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/vouchers/apply", {
        code: voucherCode,
        order_total: totalPrice,
      });

      setOrderVouchers((prev) => ({
        ...prev,
        [order.id]: {
          voucher: res.data.voucher,
          discount: res.data.discount,
          code: voucherCode,
        },
      }));

      setVoucher(res.data.voucher);
      setDiscount(res.data.discount);
      setVoucherError("");

      setVoucherError("");
    } catch (err) {
      setVoucher(null);
      setDiscount(0);
      setVoucherError(err.response?.data?.message || "Voucher không hợp lệ");
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("staff"); // Xóa thông tin đăng nhập
    navigate("/login"); // Chuyển sang trang login
  };
  //Chuyên món xuống bếp
  const sendToKitchen = async () => {
    if (!order) return;

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/orders/${order.id}/send-kitchen`
      );

      setCart((prev) =>
        prev.map((item) =>
          item.status === "pending" ? { ...item, status: "cooking" } : item
        )
      );

      alert("👨‍🍳 Bếp đã nhận món");
    } catch (err) {
      alert("❌ Chuyển bếp thất bại");
    }
  };

  /* ===================== CART ===================== */

  // const addItemToCart = (productToAdd) => {
  //   setCart((prevCart) => {
  //     const existingItem = prevCart.find((item) => item.id === productToAdd.id);
  //     if (existingItem) {
  //       return prevCart.map((item) =>
  //         item.id === productToAdd.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       );
  //     }
  //     return [...prevCart, { ...productToAdd, quantity: 1 }];
  //   });
  // };

  const addItemToOrder = async (product, quantity = 1) => {
    if (!order) {
      alert("Vui lòng chọn bàn trước");
      return;
    }

    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/orders/${order.id}/items`,
        {
          product_id: product.id,
          quantity,
          price: product.price,
        }
      );

      const newItem = res.data.item; //LẤY TỪ BACKEND

      setCart((prev) => {
        const found = prev.find((i) => i.order_item_id === newItem.id);

        if (found) {
          return prev.map((i) =>
            i.order_item_id === newItem.id
              ? { ...i, quantity: newItem.quantity }
              : i
          );
        }

        return [
          ...prev,
          {
            id: product.id,
            order_item_id: newItem.id, //CỰC KỲ QUAN TRỌNG
            name: product.name,
            price: newItem.price,
            quantity: newItem.quantity,
            status: newItem.status, // pending từ backend
          },
        ];
      });
      // 🔥 DÒNG QUYẾT ĐỊNH – LOAD LẠI MÀU BÀN
      fetchTables();
    } catch (err) {
      console.error("Add item failed", err);
      alert("Thêm món thất bại");
    }
  };

  // Nhận món từ khách (socket)
  useEffect(() => {
    if (!order) return; // ⛔ chưa có order thì chưa nhận món

    const handleNewItemFromCustomer = async (itemData) => {
      const product = products.find((p) => p.id === itemData.product_id);

      if (!product) return;

      await addItemToOrder(product, itemData.quantity || 1);
    };

    socket.on("new-item-for-staff", handleNewItemFromCustomer);

    return () => socket.off("new-item-for-staff", handleNewItemFromCustomer);
  }, [products, order]);

  // const updateQuantity = (productId, amount) => {
  //   setCart((prevCart) =>
  //     prevCart
  //       .map((item) =>
  //         item.id === productId
  //           ? { ...item, quantity: item.quantity + amount }
  //           : item
  //       )
  //       .filter((item) => item.quantity > 0)
  //   );
  // };
  const updateQuantity = async (orderItemId, newQty) => {
    if (newQty < 1) return;

    try {
      const res = await axios.patch(
        `http://127.0.0.1:8000/api/order-items/${orderItemId}/quantity`,
        { quantity: newQty }
      );

      setCart((prev) =>
        prev.map((i) =>
          i.order_item_id === orderItemId
            ? { ...i, quantity: res.data.item.quantity }
            : i
        )
      );
    } catch (err) {
      alert(err.response?.data?.message || "Không thể cập nhật số lượng");
    }
  };

  const removeItem = async (productId) => {
    if (!order) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/orders/${order.id}/items/${productId}`
      );

      // Sync lại UI
      setCart((prev) => prev.filter((item) => item.id !== productId));
    } catch (err) {
      console.error("Xóa món thất bại", err);
      alert("Không xóa được món");
    }
  };

  const totalPrice = useMemo(
    () =>
      cart
        .filter((i) => i.status !== "canceled")
        .reduce((t, i) => t + i.price * i.quantity, 0),
    [cart]
  );

  const finalTotal = Math.max(totalPrice - discount, 0);

  const hasCookingItem = cart.some(
    (i) => i.status === "pending" || i.status === "cooking"
  );

  const hasDoneItem = cart.some((i) => i.status === "done");

  const disablePayment = hasCookingItem || !hasDoneItem;

  const updateItemStatus = async (orderItemId, status) => {
    try {
      const res = await axios.patch(
        `http://127.0.0.1:8000/api/order-items/${orderItemId}/status`,
        { status }
      );

      setCart((prev) =>
        prev.map((i) =>
          i.order_item_id === orderItemId ? { ...i, status } : i
        )
      );
    } catch (err) {
      alert("Cập nhật trạng thái thất bại");
    }
  };
  // useEffect(() => {
  //   cart.forEach((item) => {
  //     if (item.status === "pending" && item.order_item_id) {
  //       setTimeout(() => {
  //         updateItemStatus(item.order_item_id, "cooking");
  //       }, 5000); // ⏱ 2 giây chuyển sang đang nấu
  //     }
  //   });
  // }, [cart]);
  useEffect(() => {
    socket.on("item-done-from-kitchen", (data) => {
      setCart((prev) =>
        prev.map((item) =>
          item.order_item_id === data.order_item_id
            ? { ...item, status: "done" }
            : item
        )
      );
    });

    return () => socket.off("item-done-from-kitchen");
  }, []);
  useEffect(() => {
    socket.on("staff_item_done", (data) => {
      setCart((prev) =>
        prev.map((item) =>
          item.order_item_id === data.order_item_id
            ? { ...item, status: "done" }
            : item
        )
      );
    });

    return () => socket.off("staff_item_done");
  }, []);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);

  const openOrder = async (tableId) => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/orders/open", {
        table_id: tableId,
      });

      const orderData = res.data;

      setOrder(orderData);
      setSelectedTable(tableId);
      const savedVoucher = orderVouchers[orderData.id];

      if (savedVoucher) {
        setVoucher(savedVoucher.voucher);
        setDiscount(savedVoucher.discount);
        setVoucherCode(savedVoucher.code);
        setVoucherError("");
      } else {
        setVoucher(null);
        setDiscount(0);
        setVoucherCode("");
        setVoucherError("");
      }

      // 🔥 QUAN TRỌNG: sync cart từ backend
      // const itemsFromDb = (orderData.items || []).map((item) => ({
      //   id: item.product.id,
      //   name: item.product.name,
      //   price: item.price,
      //   quantity: item.quantity,
      // }));
      const itemsFromDb = (orderData.items || []).map((item) => ({
        id: item.product.id,
        order_item_id: item.id, // 🔥 QUAN TRỌNG
        name: item.product.name,
        price: item.price,
        quantity: item.quantity,
        status: item.status, // 🔥 THÊM
      }));

      setCart(itemsFromDb);
    } catch (err) {
      console.error("Không mở được order", err);
    }
  };

  const handleCancelTable = async () => {
    if (!selectedTable) {
      alert("Chưa chọn bàn");
      return;
    }

    const confirmCancel = window.confirm(
      "Bạn có chắc chắn muốn hủy bàn này không?"
    );

    if (!confirmCancel) return;

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/tables/${selectedTable}/cancel`
      );

      // reset UI
      setCart([]);
      setOrder(null);
      setSelectedTable(null);

      // load lại danh sách bàn
      fetchTables();
    } catch (err) {
      console.error("Hủy bàn thất bại", err);
      alert("Không thể hủy bàn");
    }
  };

  //Thanh toán cash
  // const handleCashPayment = async () => {
  //   if (!order) return;

  //   const staff = JSON.parse(localStorage.getItem("staff"));
  //   if (!staff) {
  //     alert("Chưa đăng nhập nhân viên");
  //     return;
  //   }

  //   try {
  //     const res = await axios.post(
  //       `http://127.0.0.1:8000/api/orders/${order.id}/pay-cash`,
  //       {
  //         staff_id: staff.id, // 🔥 QUAN TRỌNG
  //         voucher_id: voucher?.id ?? null,
  //         discount_amount: discount ?? 0,
  //       }
  //     );

  //     const billId = res.data.bill_id;
  //     const billRes = await axios.get(
  //       `http://127.0.0.1:8000/api/bills/${billId}`
  //     );

  //     setBill(billRes.data);
  //     setShowBill(true);

  //     setCart([]);
  //     setOrder(null);
  //     setSelectedTable(null);
  //     fetchTables();
  //   } catch (err) {
  //     alert("Thanh toán thất bại");
  //   }
  // };
  const handleCashPayment = async () => {
    if (!order) return;

    const staff = JSON.parse(localStorage.getItem("staff"));
    if (!staff) {
      alert("Chưa đăng nhập nhân viên");
      return;
    }

    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/orders/${order.id}/pay-cash`,
        {
          staff_id: staff.id,
          voucher_id: voucher?.id ?? null,
          discount_amount: discount ?? 0,
        }
      );

      const billId = res.data.bill_id;

      // ✅ RESET STAFF UI
      setCart([]);
      setOrder(null);
      setSelectedTable(null);
      fetchTables();

      // ✅ CHUYỂN SANG BILL RIÊNG
      navigate(`/bill/${billId}`);
    } catch (err) {
      alert("Thanh toán thất bại");
    }
  };

  const handleVnpayPayment = async () => {
    if (!order || cart.length === 0) {
      alert("Order chưa có món");
      return;
    }

    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/orders/${order.id}/pay-vnpay`
      );

      window.location.href = res.data.pay_url; //redirect VNPay
    } catch (err) {
      console.error(err);
      alert("Thanh toán VNPay thất bại");
    }
  };

  /* ===================== UI ===================== */

  return (
    <>
      {/* <div style={{ marginBottom: 15 }}>
        <strong>Danh sách bàn:</strong>

        {tables.map((table) => (
          <button
            key={table.id}
            onClick={() => openOrder(table.id)}
            style={{
              marginLeft: 10,
              marginTop: 5,
              padding: "6px 12px",
              background: selectedTable === table.id ? "#28a745" : "#e0e0e0",
              color: selectedTable === table.id ? "#fff" : "#000",
              border: "none",
              cursor: "pointer",
            }}
          >
            {table.table_name}
          </button>
        ))}
      </div> */}
      {tables.map((table) => {
        const colorMap = {
          available: "#28a745", // xanh
          reserved: "#ffc107", // vàng
          occupied: "#dc3545", // đỏ
        };

        const isDisabled = false;

        return (
          <button
            key={table.id}
            disabled={isDisabled}
            onClick={() => {
              if (!isDisabled) {
                setSelectedTable(table.id); // chọn bàn
                openOrder(table.id); //mở order
              }
            }}
            style={{
              backgroundColor: colorMap[table.status],
              color: "#fff",
              margin: 8,
              padding: "8px 14px",
              border: selectedTable === table.id ? "2px solid #000" : "none",
              borderRadius: 6,
              cursor: isDisabled ? "not-allowed" : "pointer",
              opacity: isDisabled ? 0.7 : 1,
            }}
          >
            {table.table_name}
          </button>
        );
      })}

      <div className="container">
        {/* CATEGORY */}
        <aside className="left-column">
          <div className="card menu-categories">
            <ul>
              <li
                className={activeCategory === "all" ? "active" : ""}
                onClick={() => {
                  setActiveCategory("all");
                  fetchProducts("all");
                }}
              >
                TẤT CẢ
              </li>

              {categories.map((cat) => (
                <li
                  key={cat.id}
                  className={activeCategory === cat.id ? "active" : ""}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    fetchProducts(cat.id);
                  }}
                >
                  {cat.name.toUpperCase()}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* PRODUCT LIST */}
        <main className="product-list">
          {products.map((product) => (
            <article key={product.id} className="product-item">
              <img src={product.image_url} alt={product.name} />

              <div className="product-details">
                <h4>{product.name}</h4>
                <p>{product.description || ""}</p>
              </div>

              <div className="product-price">
                <span className="price">{formatCurrency(product.price)}</span>
                <button
                  className="add-btn"
                  onClick={() => addItemToOrder(product)}
                >
                  +
                </button>
              </div>
            </article>
          ))}
        </main>

        {/* ORDER */}
        <aside className="right-column card order-details">
          <h3>CHI TIẾT ĐƠN HÀNG</h3>

          <div className="order-items-list">
            {cart.length === 0 ? (
              <p style={{ padding: 20, textAlign: "center", color: "#888" }}>
                Chưa có sản phẩm trong đơn hàng
              </p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="order-item">
                  <div className="order-item-info">
                    <div className="item-name">{item.name}</div>
                    <div className="item-notes">Số lượng: {item.quantity}</div>
                    <a
                      href="#"
                      className="item-remove"
                      onClick={(e) => {
                        e.preventDefault();
                        removeItem(item.id);
                      }}
                    >
                      x Xóa
                    </a>
                  </div>

                  <div className="order-item-actions">
                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          updateQuantity(item.order_item_id, item.quantity - 1)
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.order_item_id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className="item-price">
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                    <div
                      style={{
                        color: statusColor[item.status],
                        fontSize: 12,
                        marginTop: 4,
                      }}
                    >
                      {item.status}
                    </div>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {/* {item.status === "cooking" && (
                      <label style={{ cursor: "pointer", fontSize: 13 }}>
                        <input
                          type="checkbox"
                          onChange={() =>
                            updateItemStatus(item.order_item_id, "done")
                          }
                          style={{ marginRight: 6 }}
                        />
                        Đã ra món
                      </label>
                    )} */}
                    {item.status === "done" && (
                      <span style={{ color: "#28a745", fontSize: 13 }}>
                        ✔ Đã ra món
                      </span>
                    )}

                    {/* {item.status === "done" && (
                      <label style={{ fontSize: 13, color: "#28a745" }}>
                        <input
                          type="checkbox"
                          checked
                          disabled
                          style={{ marginRight: 6 }}
                        />
                        Đã ra món
                      </label>
                    )} */}
                  </div>
                </div>
              ))
            )}
          </div>
          <button
            className="order-button"
            style={{ background: "#ff9800", marginBottom: 10 }}
            onClick={sendToKitchen}
            disabled={!cart.some((i) => i.status === "pending")}
          >
            👨‍🍳 CHUYỂN XUỐNG BẾP
          </button>

          <div className="order-summary">
            <div style={{ marginTop: 10 }}>
              <input
                type="text"
                placeholder="Nhập mã voucher"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                style={{
                  width: "100%",
                  padding: 6,
                  marginBottom: 6,
                  borderRadius: 4,
                  border: "1px solid #ccc",
                }}
              />

              <button
                onClick={applyVoucher}
                style={{
                  width: "100%",
                  padding: 6,
                  background: "#17a2b8",
                  color: "#fff",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                Áp mã
              </button>

              {voucher && (
                <p style={{ color: "#28a745", fontSize: 13, marginTop: 5 }}>
                  Đã áp mã <strong>{voucher.code}</strong> (-
                  {formatCurrency(discount)})
                </p>
              )}

              {voucherError && (
                <p style={{ color: "red", fontSize: 13, marginTop: 5 }}>
                  {voucherError}
                </p>
              )}
            </div>

            <div className="summary-row">
              <span>Tạm tính:</span>
              <span>{formatCurrency(totalPrice)}</span>
            </div>

            {discount > 0 && (
              <div className="summary-row">
                <span>Giảm giá:</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}

            <div className="summary-row">
              <strong>Thanh toán:</strong>
              <strong className="total-price">
                {formatCurrency(finalTotal)}
              </strong>
            </div>
          </div>

          <button
            className="order-button"
            onClick={handleCashPayment}
            disabled={disablePayment}
            style={{ opacity: disablePayment ? 0.6 : 1 }}
          >
            💵 THANH TOÁN TIỀN MẶT
          </button>

          {disablePayment && (
            <p style={{ color: "red", fontSize: 13, marginTop: 5 }}>
              {hasCookingItem
                ? "Không thể thanh toán khi còn món đang nấu"
                : "Không có món hoàn thành để thanh toán"}
            </p>
          )}

          <button
            className="order-button"
            style={{ background: "#005baa", marginTop: 10 }}
            onClick={handleVnpayPayment}
            disabled={hasCookingItem}
          >
            🏦 THANH TOÁN VNPay
          </button>
          <button
            className="order-button"
            style={{
              background: "#dc3545",
              marginTop: 10,
              opacity: canCancelTable ? 1 : 0.5,
            }}
            onClick={handleCancelTable}
            disabled={!canCancelTable}
          >
            ❌ HỦY BÀN
          </button>

          {!canCancelTable && (
            <p style={{ color: "red", fontSize: 13 }}>
              Bàn đã có món, không thể hủy
            </p>
          )}

          {/* <button
            onClick={handleLogout}
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              padding: "6px 12px",
              background: "#dc3545",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Logout
          </button> */}
        </aside>
      </div>
      {/* ==== BILL POPUP (BỎ Ở ĐÂY) ==== */}
      {/* {showBill && bill && (
        <BillPrint bill={bill} onClose={() => setShowBill(false)} />
      )} */}
    </>
  );
}

export default Staff;
