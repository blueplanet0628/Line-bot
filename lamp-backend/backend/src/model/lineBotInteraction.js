const mongoose = require("mongoose");

const lineBotInteractionSchema = new mongoose.Schema({
    lineUserId: { type: String, required: true },
    messageType: { type: String, enum: ["text", "button", "carousel"], required: true },
    messageContent: { type: mongoose.Schema.Types.Mixed, required: true },
    response: { type: mongoose.Schema.Types.Mixed },
    createdAt: { type: Date, default: Date.now },
  });
  
module.exports = mongoose.model("LineBotInteraction", lineBotInteractionSchema);
