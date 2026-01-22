const Review = require('../model/review');
const mongoose = require('mongoose');

// Get reviews by storeId and surveyId with filtering
exports.getReviews = async (req, res) => {
    try {
        const { storeId, surveyId, platform, rating, replyStatus, page = 1, limit = 10 } = req.query;
        
        console.log('getReviews called with params:', { storeId, surveyId, platform, rating, replyStatus, page, limit });
        
        // Require storeId
        if (!storeId) {
            console.log('storeId is required but not provided');
            return res.status(400).json({ 
                error: 'storeId is required',
                message: 'Please provide a storeId to fetch reviews'
            });
        }
        
        // Build filter object
        const filter = {};
        
        // Always filter by storeId - convert string to ObjectId
        if (storeId) {
            try {
                filter.storeId = new mongoose.Types.ObjectId(storeId);
                console.log('Filtering by storeId:', storeId);
            } catch (error) {
                console.error('Invalid storeId format:', storeId);
                return res.status(400).json({ 
                    error: 'Invalid storeId format',
                    message: 'Please provide a valid storeId'
                });
            }
        }
        
        if (surveyId) {
            try {
                filter.surveyId = new mongoose.Types.ObjectId(surveyId);
                console.log('Filtering by surveyId:', surveyId);
            } catch (error) {
                console.error('Invalid surveyId format:', surveyId);
                return res.status(400).json({ 
                    error: 'Invalid surveyId format',
                    message: 'Please provide a valid surveyId'
                });
            }
        }
        
        if (platform && platform !== '') {
            filter.platform = platform;
            console.log('Filtering by platform:', platform);
        }
        
        if (rating && rating !== '') {
            filter.rating = parseInt(rating);
            console.log('Filtering by rating:', rating);
        }
        
        
        console.log('Final filter object:', filter);
        
        // Calculate pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        
        // Get total count for pagination
        const totalReviews = await Review.countDocuments(filter);
        console.log('Total reviews found for store:', totalReviews);
        console.log('aaaaaaaaaaaaaa', filter)
        // Fetch reviews with pagination
        const reviews = await Review.find(filter)
            .populate('storeId', 'name')
            .populate('surveyId', 'title')
            .sort({ createdAt: -1 }) // Sort by createdAt instead of date since date is now a string
            .skip(skip)
            .limit(parseInt(limit));
        console.log('Fetched reviews:', reviews.length);
        

        // Format the response to match frontend expectations
        const formattedReviews = reviews.map(review => ({
            id: review._id,
            platform: review.platform,
            date: review.date, // Keep as string since it's already formatted
            rating: review.rating,
            type: review.type,
            content: review.content,
            aiAnalysis: review.aiAnalysis,
            replyStatus: review.replyStatus || 'unreplied', // Provide default if missing
            replyContent: review.replyContent,
            storeName: review.storeId?.name || '',
            surveyTitle: review.surveyId?.title || ''
        }));
        
        const response = {
            reviews: formattedReviews,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(totalReviews / parseInt(limit)),
                totalReviews,
                hasNextPage: skip + parseInt(limit) < totalReviews,
                hasPrevPage: parseInt(page) > 1
            }
        };
        
        console.log('Sending response with', formattedReviews.length, 'reviews for store:', storeId);
        res.json(response);
        
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get a single review by ID
exports.getReviewById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log('getReviewById called with id:', id);
        const review = await Review.findById(id)
            .populate('storeId', 'name')
            .populate('surveyId', 'title');
            
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        
        res.json(review);
    } catch (error) {
        console.error('Error fetching review:', error);
        res.status(500).json({ error: error.message });
    }
};

// Create a new review
exports.createReview = async (req, res) => {
    try {
        const {
            storeId,
            surveyId,
            platform,
            date,
            rating,
            type,
            content,
            aiAnalysis
        } = req.body;
        
        const review = new Review({
            storeId,
            surveyId,
            platform,
            date: date, // Keep as string, don't convert to Date
            rating,
            type,
            content,
            aiAnalysis
        });
        
        const savedReview = await review.save();
        res.status(201).json(savedReview);
    } catch (error) {
        console.error('Error creating review:', error);
        res.status(400).json({ error: error.message });
    }
};

// Update a review (e.g., add reply)
exports.updateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const review = await Review.findByIdAndUpdate(
            id,
            { ...updateData, updatedAt: new Date() },
            { new: true }
        );
        
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        
        res.json(review);
    } catch (error) {
        console.error('Error updating review:', error);
        res.status(400).json({ error: error.message });
    }
};

// Delete a review
exports.deleteReview = async (req, res) => {
    try {
        const { id } = req.params;
        
        const review = await Review.findByIdAndDelete(id);
        
        if (!review) {
            return res.status(404).json({ error: 'Review not found' });
        }
        
        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        console.error('Error deleting review:', error);
        res.status(500).json({ error: error.message });
    }
};