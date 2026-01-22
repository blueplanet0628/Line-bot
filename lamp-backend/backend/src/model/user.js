const mongoose = require("mongoose");
const ROLES = require('../config/roles')

const Schema = mongoose.Schema;

const userSchema = new Schema({
    userName: {
        type: String,
        required: true,
    },
    companyName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    accessToken: {
        type: String,
    },
    status: {
        type:String,
    },
    stores: [
        { 
            type: mongoose.Schema.Types.ObjectId, ref: 'Store' 
        }
    ],
    role: {
        type: String,
        default: 'customer'
    },
    roleName: {
        type: String,
        default: ''
    }, 
    phone: {
        type: String,
        required: false,
    },
    profilePicture: {
        type: String,
    },
    recoveryPasscode: {
        type: String
    },
    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Store'
    },
    storeCount: {
        type: Number,
        default: 0
    },
    planId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Plan",
    },
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: false 
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    lastActiveAt: {
        type: Date,
        default: null,
    },   
    updatedDate: {
        type: Date,
        required: false,
    },
});

module.exports = mongoose.model("User", userSchema);
