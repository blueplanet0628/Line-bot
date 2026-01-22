const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
    },
    //Store owner
    userId: {
        type: mongoose.Schema.Types.ObjectId, ref: "User"
    },
    //google business profile
    // businessId: {
    //     type: mongoose.Schema.Types.ObjectId, ref: "Business"
    // },

    googleBusinessId: { type: String, unique: true, sparse: true },
    googleBusinessData: {type: Object}, // Store Google API response

    // LINE Integration
    lineBotId: { type: String, sparse: true },
    lineAccessToken: { type: String }, // Securely store OAuth token
    businessType: { type: mongoose.Schema.Types.ObjectId, ref: "BusinessType", required: true },
    // Surveys & Reviews
    surveys: [{ type: mongoose.Schema.Types.ObjectId, ref: "Survey" }],
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "Review" }],
    workingDays: {
        type: Map,
        monday: { open: String, close: String },
        tuesday: { open: String, close: String },
        wednesday: { open: String, close: String },
        thursday: { open: String, close: String },
        friday: { open: String, close: String },
        saturday: { open: String, close: String },
        sunday: { open: String, close: String },
        holiday: [
            {open: String, close: String}
        ]
    },
    specialDays: {
        type: Map,
        monday: { open: String, close: String },
        tuesday: { open: String, close: String },
        wednesday: { open: String, close: String },
        thursday: { open: String, close: String },
        friday: { open: String, close: String },
        saturday: { open: String, close: String },
        sunday: { open: String, close: String },
        holiday: [
            {open: String, close: String}
        ]
    },
    restDays: {
        type: Map,
        monday: [{type: Number}],
        tuesday: [{type: Number}],
        wednesday: [{type: Number}],
        thursday: [{type: Number}],
        friday: [{type: Number}],
        saturday: [{type: Number}],
        sunday: [{type: Number}],
    },
    holidayAsRestDay: { type: Boolean, default: false },
}, {timestamps: true})

module.exports = mongoose.model('Store', storeSchema)