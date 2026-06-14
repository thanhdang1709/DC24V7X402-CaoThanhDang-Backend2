const express = require("express");
const cors = require("cors");
const contactsRouter = require("./app/routes/contact.route");
const ApiError = require("./app/api-error");

const app = express();

app.use(cors());
app.use(express.json());

// Route mặc định để kiểm tra server
app.get("/", (req, res) => {
  res.json({ message: "Chào mừng đến với ứng dụng quản lý danh bạ." });
});

// Đăng ký các route quản lý liên hệ
app.use("/api/contacts", contactsRouter);

// Xử lý 404 - route không tồn tại
app.use((req, res, next) => {
  return next(new ApiError(404, "Resource not found"));
});

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
  return res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
