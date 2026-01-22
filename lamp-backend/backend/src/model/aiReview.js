const mongoose = require("mongoose");

const aiReviewSchema = new mongoose.Schema({
    business: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
    response: { type: mongoose.Schema.Types.ObjectId, ref: "SurveyResponse", required: true },
    aiGeneratedReview: { type: String, required: true },
    editedReview: { type: String }, //If admin makes changes
    status: { type: String, enum: ["pending", "approved", "posted"], default:"pending" },
    googleReviewUrl: { type: String }, //Direct link to GBP review
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AIReview", aiReviewSchema);