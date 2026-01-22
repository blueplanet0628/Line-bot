const express = require("express");
const router = express.Router();

const lineController = require("../../../controllers/lineBotController");

router.get('/fetchAllQuestions', lineController.fetchAllQuestions);

// LINE notification settings routes
router.get('/notification-settings', lineController.getLineNotificationSettings);
router.post('/notification-settings', lineController.saveLineNotificationSettings);
router.post('/test-notification', lineController.sendTestNotification);