const express = require('express');
const userController = require('../controller/user.controller');
const authUser = require('../middleware/Auth.middleware');  // FIXED
const router = express.Router();
const { body } = require('express-validator');

router.post(
    '/register',
    [
        body('email').isEmail().withMessage('Invalid email address'),
        body('fullname.firstname')
            .isLength({ min: 3 })
            .withMessage("First name must be at least 3 characters"),
        body('password')
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters long"),
    ],
    userController.registerUser
);

router.post(
    '/login',
    [
        body('email').isEmail().withMessage('Invalid email address'),
        body('password')
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters'),
    ],
    userController.loginUser
);

router.get('/profile', authUser, userController.getUserProfile);

module.exports = router;
