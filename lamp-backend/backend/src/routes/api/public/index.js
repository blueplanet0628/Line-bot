// routes/api/public/index.js
const express = require('express');
const authMiddleware = require('../../../middlewares/authMiddleware')
const router = express.Router();

const userRoutes = require('./userRoutes'); // Import user routes
const userController = require('../../../controllers/userController.js');

router.post('/user/sign-in', userController.signIn);

router.use('/user', authMiddleware(['admin', 'customer']), userRoutes);

module.exports = router;