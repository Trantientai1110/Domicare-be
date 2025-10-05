const http = require("http");

const express = require("express");
const cors = require("cors");
// const socketio = require('socket.io');
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// const server = http.createServer(app);
// const io = socketio(server, {
//   cors: {
//     origin: '*'
//   }
// });
// require('./socket/chat')(io);

const authRoutes = require("./src/routes/auth");
const bannersRoutes = require("./src/routes/banners");
const billsRoutes = require("./src/routes/bills");
const billdetailRoutes = require("./src/routes/billdetail");
const servicesRoutes = require("./src/routes/services");
const servicerequestRoutes = require("./src/routes/serviceRequest");
const servicepricingsRoutes = require("./src/routes/servicepricings");
const promotionsRoutes = require("./src/routes/promotions");
const bookingsRoutes = require("./src/routes/bookings");
const bookingdetailRoutes = require("./src/routes/bookingdetail");
const chatmessageRoutes = require("./src/routes/chat");
const favoritesRoutes = require("./src/routes/favorite");
const feedbacksRoutes = require("./src/routes/feedbacks");
// const payMethodsRoutes = require("./src/routes/payMethods");
const reportsRoutes = require("./src/routes/reports");
const categoriesRoutes = require("./src/routes/categories");

app.use("/api/auth", authRoutes);
app.use("/api/banners", bannersRoutes);
app.use("/api/bills", billsRoutes);
app.use("/api/billdetail", billdetailRoutes);
app.use("/api/bookingdetail", bookingdetailRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/servicerequest", servicerequestRoutes);
app.use("/api/servicepricings", servicepricingsRoutes);
app.use("/api/promotions", promotionsRoutes);
app.use("/api/chats", chatmessageRoutes);
app.use("/api/favorite", favoritesRoutes);
app.use("/api/feedbacks", feedbacksRoutes);
// app.use("/api/payMethods", payMethodsRoutes);
app.use("/api/reports", reportsRoutes);
// app.js
app.use("/api/categories", categoriesRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Website Management API",
    version: "1.0.0",
    endpoints: {
      auth: "api/auth",
      banners: "api/banners",
      bills: "api/bills",
      billdetail: "api/billdetail",
      services: "api/services",
      bookingdetail: "api/bookingdetail",
      bookings: "api/bookings",
      pricings: "api/servicepricings",
      promotions: "api/promotions",
      servicerequest: "api/servicerequest",
      favorite: "api/favorite",
      feedbacks: "api/feedbacks",
      // payMethods: "api/payMethods",
      reports: "api/reports",
      chat: "api/chats",
      categories: "api/categories",
    },
  });
});

app.get("/", (req, res) => {
  res.send("DomiCare Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});
// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });
