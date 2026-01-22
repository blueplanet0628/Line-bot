const mongoose = require("mongoose");

const lineBotMessageTemplate = new mongoose.Schema({
    title: {
        type: String, required: true
    },
    description: {
        type: String, required: true
    },
    status: {
        type: Boolean, required: false
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId, ref: "User", required: true
    },
    lastUpdatedAt: {
        type: Date, default: Date.now
    }
})

module.exports = mongoose.model("LineBotMessageTemplate", lineBotMessageTemplate)