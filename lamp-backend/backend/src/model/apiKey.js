const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema({
    name: {
        type: String
    },
    toke: {
        type: String
    },
    createdDate: {
        type: String
    },
    lastUpdatedDate: {
        type: String
    },
    status: {
        type: Boolean,
        default: false
    }
}, {collection: 'apiKeys'})

module.exports = mongoose.model('ApiKey', apiKeySchema)