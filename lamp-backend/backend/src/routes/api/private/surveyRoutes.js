const express = require('express');
const router = express.Router();
const surveyController = require('../../../controllers/surveyController');

// Create a new survey
router.post('/', surveyController.createSurvey);

// Get all surveys
router.get('/', surveyController.getSurveys);

// Get surveys by store ID
router.get('/store/:storeId', surveyController.getSurveysByStore);

// Get a survey by ID
router.get('/:id', surveyController.getSurveyById);

// Update a survey by ID
router.put('/:id', surveyController.updateSurvey);

// Delete a survey by ID
router.delete('/:id', surveyController.deleteSurvey);

module.exports = router; 