const mongoose = require("mongoose");

const surveyResponseSchema = new mongoose.Schema({
    survey: {
        type: mongoose.Schema.Types.ObjectId, ref: "Survey", required: true
    },
    lineUserId: {
        type: String
    },
    responses: [
        {
            questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
            answer: { type: mongoose.Schema.Types.ObjectId, required: true },
            star: { type: Number, required: true },
        },
    ],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("SurveyResponse", surveyResponseSchema, "surveyResponses");