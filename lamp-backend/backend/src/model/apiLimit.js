const mongoose = require("mongoose");

const apiLimitSchema = new mongoose.Schema({
    rateLimit: {
        type: Number
    },
    ipWhiteList: {
        type: [String]
    }
}, {collection: 'apiLimits'})

module.exports = mongoose.model("ApiLimit", apiLimitSchema)