const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const settingSchema = new Schema({
    serviceName: {
        type: String,
    },
    maintainMode: {
        type: Boolean,
        default: false
    },
    registerLimitation: {
        type: Boolean,
        default: false
    },
    passwordPolicy: {
        type: String,
    },
    logLastPeriod: {
        type: String,
    },
    autoBackupCycle: {
        type: String,
    }
}, {collection: 'generalSettings'});

module.exports = mongoose.model("Setting", settingSchema);