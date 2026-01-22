// routes/api/public/stripeRoutes.js
const express = require('express');
const router = express.Router();
const planController = require('../../../controllers/planController.js');

router.post('/create-plan', planController.createPlan);
router.get('/fetchPlans', planController.fetchPlans);
router.post('/updatePlan', planController.updatePlanDetails);

module.exports = router;