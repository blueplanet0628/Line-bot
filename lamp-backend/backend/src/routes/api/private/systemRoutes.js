const express = require('express');
const router = express.Router();
const systemController = require('../../../controllers/systemController.js');

router.get('/getGeneralSetting', systemController.getGeneralSetting);
router.post('/updateGeneralSetting', systemController.updateGeneralSetting);

router.get('/getSecuritySetting', systemController.getSecuritySetting);
router.post('/updateSecuritySetting', systemController.updateSecuritySetting);

router.get('/getDataSetting', systemController.getDataSetting);
router.post('/updateDataSetting', systemController.updateDataSetting);

router.get('/getDataBackup', systemController.getDataBackup);
router.post('/updateDataBackup', systemController.updateDataBackup);

router.get('/getNoticeSetting', systemController.getNoticeSetting);
router.post('/updateNoticeSetting', systemController.updateNoticeSetting);

router.get('/getApiKeys', systemController.getApiKeys);
router.get('/getApiLimit', systemController.getApiLimit);
router.post('/updateApiLimit', systemController.updateApiLimit);

module.exports = router;
