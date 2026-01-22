const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const securitySettingSchema = new Schema({
    twoFactorAuth: {
        type: Boolean,
        default: false,
    },
    sessionTimeout: {
        type: Number,
        enum: [10, 20, 30],
        default: 10
    },
    ipLimitation: {
        type: [String],
        default: []
    },
    encodingSetting: {
        type: String
    },
    dataEncoding: {
        type: Boolean
    }
}, {collection: 'securitySettings'})

module.exports = mongoose.model('SecuritySetting', securitySettingSchema)