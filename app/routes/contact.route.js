const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contact.controller");

// POST /api/contacts - Tạo liên hệ mới
router.post("/", contactController.create);

// GET /api/contacts - Lấy tất cả liên hệ
router.get("/", contactController.findAll);

// DELETE /api/contacts - Xóa tất cả liên hệ
router.delete("/", contactController.deleteAll);

// GET /api/contacts/favorite - Lấy danh sách liên hệ yêu thích
router.get("/favorite", contactController.findAllFavorite);

// GET /api/contacts/:id - Lấy một liên hệ theo id
router.get("/:id", contactController.findOne);

// PUT /api/contacts/:id - Cập nhật liên hệ theo id
router.put("/:id", contactController.update);

// DELETE /api/contacts/:id - Xóa liên hệ theo id
router.delete("/:id", contactController.delete);

module.exports = router;
