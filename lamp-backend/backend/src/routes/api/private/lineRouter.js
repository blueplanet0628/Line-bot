const express = require("express");
const router = express.Router();

const lineController = require("../../../controllers/lineBotController");

// Simple test route first
router.get('/test', (req, res) => {
    res.json({ message: 'LINE router is working' });
});

router.get('/fetchAllQuestions', lineController.fetchAllQuestions);

// LINE notification settings routes
router.get('/notification-settings', lineController.getLineNotificationSettings);
router.post('/notification-settings', lineController.saveLineNotificationSettings);
router.post('/test-notification', lineController.sendTestNotification);

// Survey UI settings routes
router.get('/survey-ui-settings', lineController.getSurveyUISettings);
router.post('/survey-ui-settings', lineController.saveSurveyUISettings);


// Line Bot Id routes
router.get('/line-bot-id', lineController.getLineBotId);
router.post('/line-bot-id', lineController.saveLineBotId);
router.post('/bot-info', lineController.getBotInfo);

module.exports = router;