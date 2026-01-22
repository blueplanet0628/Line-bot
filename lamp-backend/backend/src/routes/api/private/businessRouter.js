const express = require("express");
const router = express.Router();

const businessController = require('../../../controllers/businessController.js');

router.get('/getAllBusinesses', businessController.fetchAll);
router.post('/createBusiness', businessController.createBusiness);
router.post('/createMultipleBusinesses', businessController.createMultipleBusinesses);
router.put('/updateBusiness/:id', businessController.updateBusiness);

module.exports = router;