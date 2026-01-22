// routes/api/private/index.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../../../middlewares/authMiddleware')

// Import individual route files
const planRoutes = require('./planRoutes');
const userRoutes = require('./userRoutes');
const systemRoutes = require('./systemRoutes');
const searchRoutes = require('./searchRoutes');
const storeRoutes = require('./storeRoutes');
const surveyRoutes = require('./surveyRoutes');
const surveyResponseRoutes = require('./surveyResponseRoutes');
const lineRouter = require('./lineRouter');
const reviewRoutes = require('./reviewRoutes');

router.use('/plan', authMiddleware(['admin']), planRoutes);
router.use('/user', authMiddleware(['admin']), userRoutes);
router.use('/system', authMiddleware(['admin']), systemRoutes);
router.use('/store', authMiddleware(['admin', 'customer']), storeRoutes);
router.use('/search', authMiddleware(['admin']), searchRoutes);
router.use('/surveys', authMiddleware(['admin', 'customer']), surveyRoutes);
router.use('/survey-responses', authMiddleware(['admin', 'customer']), surveyResponseRoutes);
router.use('/line', authMiddleware(['admin', 'customer']), lineRouter);
router.use('/reviews', authMiddleware(['admin', 'customer']), reviewRoutes);

module.exports = router;
