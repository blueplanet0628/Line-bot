const mongoose = require("mongoose");

const lineNoticeSetting = mongoose.Schema({
    afterTime: {
        type: Number
    },
    reserveTime: {
        type: Number
    },
    regularTime: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId, ref: "User", required: true
    },
    testAccount: {
        type: String
    }
})

module.exports = mongoose.model("LineNoticeSetting", lineNoticeSetting);