const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    googleBusinessId: { type: String, unique: true },
    googleBusinessData: {type: Object}, // Store Google API response
    name: { type: String, required: true },
    businessType: { type: mongoose.Schema.Types.ObjectId, ref: "BusinessType", required: true }, // e.g., "beauty salon", "clinic"
    // stores: [{ type: mongoose.Schema.Types.ObjectId, ref: "Store" }], // Linked stores
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Business", businessSchema)