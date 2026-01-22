const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    storeId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Store", 
        required: true 
    },
    surveyId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Survey", 
        required: true 
    },
    platform: { 
        type: String, 
        required: true,
        enum: ['Google', '食べログ', 'その他', 'LINE'] // Added 'LINE'
    },
    date: { 
        type: String, // Changed from Date to String to match actual data
        required: true 
    },
    rating: { 
        type: Number, 
        required: true, 
        min: 1, 
        max: 5 
    },
    type: { 
        type: String, 
        required: true,
        enum: ['AI分析', '早急な対応が必要です', '改善が必要です', '満足'] // Added '満足'
    },
    content: { 
        type: String, 
        required: true 
    },
    aiAnalysis: { 
        type: String, 
        required: true 
    },
    replyStatus: { 
        type: String, 
        default: 'unreplied',
        enum: ['unreplied', 'replied']
    },
    replyContent: { 
        type: String 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    updatedAt: { 
        type: Date, 
        default: Date.now 
    }
});

// Update the updatedAt field before saving
reviewSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

module.exports = mongoose.model("Review", reviewSchema, "reviews");
