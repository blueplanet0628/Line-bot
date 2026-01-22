// routes/api/public/userRoutes.js

const express = require('express');
const router = express.Router();
const userController = require('../../../controllers/userController.js');

// router.post('/sign-in', userController.signIn);
//Fetch me profile
router.get('/me', userController.getMe);

//sub-account management
router.get('/getSubAccounts', userController.getSubAccounts);
router.post('/createSubAccount', userController.createSubAccount);
router.get('/getSubAccount/:id', userController.getSubAccountById);
router.put('/updateSubAccount/:id', userController.updateSubAccount);
router.delete('/deleteSubAccount/:id', userController.deleteSubAccount);

router.get('/getPermissions', userController.getUserPermissions);
// Fetch User Details
router.get('/:userId', userController.fetchUserDetails);


// Update User Details
router.put('/updateUserByAdmin/:userId', userController.updateUserDetails);

// Delete User
router.delete('/deleteUserByAdmin/:userId', userController.deleteUser);

router.post('/new-user', userController.createUser);

router.post('/forgotPassword', userController.forgotPassword)

router.post('/confirmForgetLink', userController.confirmForgetLink)


router.post('/upgradePassword', userController.upgradePassword)



module.exports = router;
