const mongoose = require("mongoose");

const lineBotId = mongoose.Schema({
    lineBotId: {
        type: String, required: true
    },
    channelToken: {
        type: String
    },
    webhookUrl: {
        type: String
    },
    accessUserId: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId, ref: "User", required: true
    },
    surveyId:{
        type: mongoose.Schema.Types.ObjectId, ref: "Survey"
    },
    storeId: {
        type: mongoose.Schema.Types.ObjectId, ref: "Store"
    },
})

// Create a unique compound index for userId + surveyId combination
lineBotId.index({ userId: 1, surveyId: 1 }, { unique: true });

module.exports = mongoose.model("LineBotId", lineBotId);