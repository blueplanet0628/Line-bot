const mongoose = require("mongoose");

const surveyUI = mongoose.Schema({
    headerColor: {
        type: String,
    },
    font: {
        type: String, 
    },
    gap: {
        type: Number
    },
    buttonStyle: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId, ref: "User", required: true
    }
})

module.exports = mongoose.model("SurveyUI", surveyUI)