const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const backupRestore = Schema({
    date: {
        type: Date
    },
    size: {
        type: Number
    },
    status: {
        type: Boolean
    },
}, {collection: 'dataBackups'})

module.exports = mongoose.model('DataBackup', backupRestore)