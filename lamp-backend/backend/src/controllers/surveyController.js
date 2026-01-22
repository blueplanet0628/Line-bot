const Survey = require('../model/survey');

// Create a new survey
exports.createSurvey = async (req, res) => {
    try {
        console.log('Request body:', req.body);
        
        // Validate required fields
        if (!req.body.store) {
            return res.status(400).json({ error: 'Store ID is required' });
        }
        if (!req.body.title) {
            return res.status(400).json({ error: 'Title is required' });
        }
        if (!req.body.startPeriod) {
            return res.status(400).json({ error: 'Start period is required' });
        }
        if (!req.body.endPeriod) {
            return res.status(400).json({ error: 'End period is required' });
        }
        if (!req.body.questions || !Array.isArray(req.body.questions) || req.body.questions.length === 0) {
            return res.status(400).json({ error: 'At least one question is required' });
        }

        // Validate each question
        for (const question of req.body.questions) {
            if (!question.questionText) {
                return res.status(400).json({ error: 'Question text is required for all questions' });
            }
            if (!question.answerType) {
                return res.status(400).json({ error: 'Answer type is required for all questions' });
            }
        }

        // Convert date strings to Date objects
        const surveyData = {
            ...req.body,
            startPeriod: new Date(req.body.startPeriod),
            endPeriod: new Date(req.body.endPeriod)
        };

        const survey = new Survey(surveyData);
        const savedSurvey = await survey.save();
        console.log('Saved survey:', savedSurvey);
        res.status(201).json(savedSurvey);
    } catch (error) {
        console.error('Error creating survey:', error);
        if (error.name === 'ValidationError') {
            return res.status(400).json({ 
                error: 'Validation Error', 
                details: Object.values(error.errors).map(err => err.message)
            });
        }
        res.status(400).json({ error: error.message });
    }
};

// Get all surveys
exports.getSurveys = async (req, res) => {
    try {
        const surveys = await Survey.find().populate('store');
        res.json(surveys);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get surveys by store ID
exports.getSurveysByStore = async (req, res) => {
    try {
        const { storeId } = req.params;
        console.log('getSurveysByStore called with storeId:', storeId);
        
        if (!storeId) {
            return res.status(400).json({ error: 'Store ID is required' });
        }
        
        const surveys = await Survey.find({ store: storeId }).populate('store');
        console.log('Found surveys:', surveys.length);
        res.json(surveys);
    } catch (error) {
        console.error('Error in getSurveysByStore:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get a survey by ID
exports.getSurveyById = async (req, res) => {
    try {
        const survey = await Survey.findById(req.params.id).populate('store');
        if (!survey) {
            return res.status(404).json({ error: 'Survey not found' });
        }
        res.json(survey);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a survey by ID
exports.updateSurvey = async (req, res) => {
    try {
        // Convert date strings to Date objects if provided
        const updateData = { ...req.body };
        if (req.body.startPeriod) {
            updateData.startPeriod = new Date(req.body.startPeriod);
        }
        if (req.body.endPeriod) {
            updateData.endPeriod = new Date(req.body.endPeriod);
        }

        const survey = await Survey.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
        if (!survey) {
            return res.status(404).json({ error: 'Survey not found' });
        }
        res.json(survey);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete a survey by ID
exports.deleteSurvey = async (req, res) => {
    try {
        const survey = await Survey.findByIdAndDelete(req.params.id);
        if (!survey) {
            return res.status(404).json({ error: 'Survey not found' });
        }
        res.json({ message: 'Survey deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}; 