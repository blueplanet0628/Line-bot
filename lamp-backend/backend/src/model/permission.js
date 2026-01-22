const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    dashboard: { type: Boolean, default: true },
    storeManagement: {type: Boolean, default: false},
    surveyManagement: {type: Boolean, default: false},
    reviewManagement: {type: Boolean, default: false},
    rankingMeasurement: {type: Boolean, default: false},
    subaccountManagement: {type: Boolean, default: false},
    linebotSetting: {type: Boolean, default: false}
}, {timestamps: true}, {collection: 'permissions'});

module.exports = mongoose.model("Permission", permissionSchema);