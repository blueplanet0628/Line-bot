const mongoose = require("mongoose");

const searchRankingSchema = new mongoose.Schema({
    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store",
        required: true
    },
    keyword: {
        type: String,
        required: true
    },
    region: {
        type: String,
        required: true
    },
    ranking: {
        type: Number,
        required: true
    },
    fetchedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("SearchRanking", searchRankingSchema)