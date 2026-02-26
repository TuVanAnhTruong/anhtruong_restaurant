const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// io.on("connection", (socket) => {
//   console.log("Một người dùng đã kết nối:", socket.id);

//   socket.on("add-item-to-order", (itemData) => {
//     console.log("Món ăn mới được thêm:", itemData);
//     socket.broadcast.emit("new-item-for-staff", itemData);
//   });

//   socket.on("disconnect", () => {
//     console.log("Người dùng đã ngắt kết nối:", socket.id);
//   });
// });
io.on("connection", (socket) => {
  console.log("Một người dùng đã kết nối:", socket.id);

  // ✅ ĐÃ CÓ – giữ nguyên
  socket.on("add-item-to-order", (itemData) => {
    console.log("Món ăn mới được thêm:", itemData);
    socket.broadcast.emit("new-item-for-staff", itemData);
  });

  // 🔥 CHỈ THÊM CHỖ NÀY – BẾP BÁO DONE
  socket.on("kitchen_done", (data) => {
    /**
     * data = {
     *   order_item_id,
     *   order_id,
     *   table_id
     * }
     */
    console.log("👨‍🍳 Bếp báo đã nấu xong:", data);

    // gửi cho nhân viên (KHÔNG ảnh hưởng socket khác)
    socket.broadcast.emit("staff_item_done", data);
  });

  socket.on("disconnect", () => {
    console.log("Người dùng đã ngắt kết nối:", socket.id);
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Backend đang chạy tại http://localhost:${PORT}`);
});
