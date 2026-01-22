const express = require('express');
const router = express.Router();
const surveyResponseController = require('../../../controllers/surveyResponseController');

// Get response count for a specific survey
router.get('/count/:surveyId', surveyResponseController.getResponseCount);

// Get response counts for multiple surveys
router.post('/counts', surveyResponseController.getResponseCounts);

// Get all responses for a survey
router.get('/survey/:surveyId', surveyResponseController.getSurveyResponses);

// Create a new survey response
router.post('/', surveyResponseController.createSurveyResponse);

module.exports = router; 