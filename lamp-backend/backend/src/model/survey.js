const mongoose = require("mongoose");

const surveySchema = new mongoose.Schema({
    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Store",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    startPeriod: {
        type: Date,
        required: true
    },
    endPeriod: {
        type: Date,
        required: true
    },
    questions: [
        {
            questionText: {
                type: String, 
                required: true
            },
            answerType: {
                type: String,
                required: true
            },
            isMustAnswer: {
                type: Boolean,
                default: false
            }
        }
    ],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
surveySchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

module.exports = mongoose.model("Survey", surveySchema);