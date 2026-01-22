const mongoose = require("mongoose");

const businessTypeSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    aiReviewTemplate: { type: String, required: true }, // Default AI-generated review template
    responseTemplates: { type: Object, default: {} }, // Custom response phrases
})

module.exports = mongoose.model("BusinessType", businessTypeSchema)