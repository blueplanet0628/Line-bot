const mongoose = require('mongoose');

const noticeSettingSchema = new mongoose.Schema({
    rateLimit: {
        type: Number
    },
    errorOcccur: {
        type: Boolean
    },
    backupFinish: {
        type: Boolean
    },
    accountRegister: {
        type: Boolean
    },
    normalReport: {
        type:  Boolean
    },
    webhookUrl: {
        type: String
    }
}, {collection: 'noticeSettings'})

module.exports = mongoose.model('NoticeSetting', noticeSettingSchema)