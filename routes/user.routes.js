const express=require('express');
const userController = require('../controller/user.controller');
const router=express.Router();
const {body}=require('express-validator');

router.post('/register',[
    body('email').isEmail().withMessage('Invalid email address'),
    body('fullname.firstname').isLength({min:3}).withMessage("first name must be at least 3 character"),
   body('password').isLength({ min: 6 }).withMessage("password must be atleast 6 character long"),
],
userController.registerUser
)

module.exports=router;