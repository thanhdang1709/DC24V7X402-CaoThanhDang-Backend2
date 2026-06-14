const app = require("./app");
const config = require("./app/config");
const MongoDB = require("./app/utils/mongodb.util");

const PORT = config.app.port;

// Kết nối MongoDB trước khi khởi động server
MongoDB.connect(config.db.uri)
    .then(() => {
        console.log("Đã kết nối đến cơ sở dữ liệu MongoDB");
        app.listen(PORT, () => {
            console.log(`Server đang chạy tại http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Không thể kết nối đến cơ sở dữ liệu MongoDB:", error);
        process.exit();
    });
