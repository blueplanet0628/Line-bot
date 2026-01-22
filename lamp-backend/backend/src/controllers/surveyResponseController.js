const SurveyResponse = require('../model/surveyResponse');
const mongoose = require('mongoose');

// Get response count for a specific survey
exports.getResponseCount = async (req, res) => {
    try {
        const { surveyId } = req.params;
        
        if (!surveyId) {
            return res.status(400).json({ error: 'Survey ID is required' });
        }
        
        const count = await SurveyResponse.countDocuments({ survey: surveyId });
        console.log(`Response count for survey ${surveyId}:`, count);
        res.json({ count });
    } catch (error) {
        console.error('Error getting response count:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get response counts for multiple surveys
exports.getResponseCounts = async (req, res) => {
    try {
        const { surveyIds } = req.body;
        console.log('Received surveyIds:', surveyIds);
        
        if (!surveyIds || !Array.isArray(surveyIds)) {
            return res.status(400).json({ error: 'Survey IDs array is required' });
        }
        
        
        const counts = await SurveyResponse.aggregate([
            {
                $match: {
                    survey: { $in: surveyIds.map(id => new mongoose.Types.ObjectId(id)) }
                }
            },
            {
                $group: {
                    _id: '$survey',
                    count: { $sum: 1 }
                }
            }
        ]);
        
        console.log('Aggregation result:', counts);
        
        // Convert to object with survey ID as key
        const countMap = {};
        counts.forEach(item => {
            countMap[item._id.toString()] = item.count;
        });
        
        console.log('Final countMap:', countMap);
        
        // Alternative approach: Use individual countDocuments queries
        console.log('Trying alternative approach with individual queries...');
        const alternativeCountMap = {};
        for (const surveyId of surveyIds) {
            try {
                const count = await SurveyResponse.countDocuments({ survey: surveyId });
                alternativeCountMap[surveyId] = count;
                console.log(`Alternative: Survey ${surveyId}: ${count} responses`);
            } catch (err) {
                console.error(`Error counting responses for survey ${surveyId}:`, err);
                alternativeCountMap[surveyId] = 0;
            }
        }
        console.log('Alternative countMap:', alternativeCountMap);
        
        res.json(countMap);
    } catch (error) {
        console.error('Error getting response counts:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get all responses for a survey
exports.getSurveyResponses = async (req, res) => {
    try {
        const { surveyId } = req.params;
        
        if (!surveyId) {
            return res.status(400).json({ error: 'Survey ID is required' });
        }
        
        const responses = await SurveyResponse.find({ survey: surveyId })
            .populate('survey')
            .sort({ createdAt: -1 });
        
        res.json(responses);
    } catch (error) {
        console.error('Error getting survey responses:', error);
        res.status(500).json({ error: error.message });
    }
};

// Create a new survey response
exports.createSurveyResponse = async (req, res) => {
    try {
        const { survey, lineUserId, responses } = req.body;
        
        if (!survey) {
            return res.status(400).json({ error: 'Survey ID is required' });
        }
        
        if (!responses || !Array.isArray(responses) || responses.length === 0) {
            return res.status(400).json({ error: 'Responses array is required' });
        }
        
        const surveyResponse = new SurveyResponse({
            survey,
            lineUserId,
            responses
        });
        
        const savedResponse = await surveyResponse.save();
        res.status(201).json(savedResponse);
    } catch (error) {
        console.error('Error creating survey response:', error);
        res.status(400).json({ error: error.message });
    }
}; 