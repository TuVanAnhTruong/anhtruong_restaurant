// import { useEffect, useRef, useState } from "react";
// import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
// import socket from "../../socket";
// import "./no.scss";

// export default function Notice() {
//   const [notifyCount, setNotifyCount] = useState(0);
//   const [soundEnabled, setSoundEnabled] = useState(false);
//   const audioRef = useRef(null);

//   useEffect(() => {
//     const handleNewReservation = (data) => {
//       console.log("🔔 Admin nhận đặt bàn:", data);
//       setNotifyCount((prev) => prev + 1);

//       if (audioRef.current && soundEnabled) {
//         audioRef.current.currentTime = 0;
//         audioRef.current.play().catch(() => {});
//       }
//     };

//     socket.on("admin-new-reservation", handleNewReservation);

//     return () => {
//       socket.off("admin-new-reservation", handleNewReservation);
//     };
//   }, [soundEnabled]);

//   const enableSound = async () => {
//     try {
//       await audioRef.current.play();
//       audioRef.current.pause();
//       audioRef.current.currentTime = 0;
//       setSoundEnabled(true);
//       alert("🔊 Đã bật chuông thông báo");
//     } catch (err) {
//       alert("⚠️ Trình duyệt chặn âm thanh, hãy click lại");
//     }
//   };

//   return (
//     <div className="navbar">
//       <audio
//         ref={audioRef}
//         src="/sounds/mixkit-happy-bells-notification-937.wav"
//         preload="auto"
//       />

//       {!soundEnabled && (
//         <button onClick={enableSound} className="btn">
//           🔔 Bật chuông thông báo
//         </button>
//       )}

//       <div className="items">
//         <div className="item">
//           <NotificationsNoneOutlinedIcon className="icon" />
//           {notifyCount > 0 && <div className="counter">{notifyCount}</div>}
//         </div>
//       </div>
//     </div>
//   );
// }
