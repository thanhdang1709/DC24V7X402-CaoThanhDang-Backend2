const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");
const ContactService = require("../services/contact.service");

// Tạo liên hệ mới
exports.create = async (req, res, next) => {
    if (!req.body?.name) {
        return next(new ApiError(400, "Tên liên hệ không được để trống"));
    }
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi tạo liên hệ"));
    }
};

// Lấy tất cả liên hệ (có thể tìm theo tên)
exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const contactService = new ContactService(MongoDB.client);
        const { name } = req.query;
        if (name) {
            documents = await contactService.findByName(name);
        } else {
            documents = await contactService.find({});
        }
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi lấy danh sách liên hệ"));
    }
    return res.send(documents);
};

// Lấy liên hệ theo ID
exports.findOne = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy liên hệ"));
        }
        return res.send(document);
    } catch (error) {
        return next(
            new ApiError(500, `Đã xảy ra lỗi khi lấy liên hệ có id=${req.params.id}`)
        );
    }
};

// Cập nhật liên hệ theo ID
exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Dữ liệu cập nhật không được để trống"));
    }
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy liên hệ"));
        }
        return res.send({ message: "Liên hệ đã được cập nhật thành công" });
    } catch (error) {
        return next(
            new ApiError(500, `Đã xảy ra lỗi khi cập nhật liên hệ có id=${req.params.id}`)
        );
    }
};

// Xóa liên hệ theo ID
exports.delete = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy liên hệ"));
        }
        return res.send({ message: "Liên hệ đã được xóa thành công" });
    } catch (error) {
        return next(
            new ApiError(500, `Đã xảy ra lỗi khi xóa liên hệ có id=${req.params.id}`)
        );
    }
};

// Lấy tất cả liên hệ yêu thích
exports.findAllFavorite = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const documents = await contactService.findFavorite();
        return res.send(documents);
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi lấy danh sách liên hệ yêu thích"));
    }
};

// Xóa tất cả liên hệ
exports.deleteAll = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const deletedCount = await contactService.deleteAll();
        return res.send({ message: `Đã xóa thành công ${deletedCount} liên hệ` });
    } catch (error) {
        return next(new ApiError(500, "Đã xảy ra lỗi khi xóa tất cả liên hệ"));
    }
};
