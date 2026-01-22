const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const dataBackupSchema = new Schema({
    autoBackupCycle: {
        type: String,
        enum: ['毎日', '毎週', '毎月'],
    },
    time: {
        type: String,
        enum: ['03:00', '04:00', '05:00'],
    },
    logDataClean: {
        type: String
    },
    analysisDataClean: {
        type: String
    },
    backupClean: {
        type: String
    }
}, {collection: 'dataSettings'})

module.exports = mongoose.model('DataSetting', dataBackupSchema)