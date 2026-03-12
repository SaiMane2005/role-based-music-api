const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');


router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/logout', authController.logoutUser);
module.exports = router;//this line of code is used to export the router variable, which contains the instance of the Express Router. By exporting it, we can import and use this router in other files, such as the app.js file where we will mount it on a specific path to handle authentication-related routes.