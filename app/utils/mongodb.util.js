const { MongoClient } = require("mongodb");

class MongoDB {
    static client;

    static async connect(uri) {
        if (!MongoDB.client) {
            MongoDB.client = new MongoClient(uri);
            await MongoDB.client.connect();
            console.log("Đã kết nối đến MongoDB:", uri);
        }
        return MongoDB.client;
    }

    static get db() {
        if (!MongoDB.client) {
            throw new Error("Chưa kết nối đến MongoDB");
        }
        return MongoDB.client.db();
    }
}

module.exports = MongoDB;
