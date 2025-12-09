
const userModel = require('../model/user.model');
const userService=require('../services/user.service');
const {validationResult}=require ('express-validator');

module.exports.registerUser=async (req,res)=>{
    const err=validationResult(req);
    if(!err.isEmpty()){
        return res.status(400).json({errors:err.array()});
    }

    const {fullname,email,password}=req.body;
    const isUserExist=await userModel.findOne({email});
    if(isUserExist){
        return res.status(400).json({message:'user already exist'});
    }
    const user=await userService.createUser({
        firstname:fullname.firstname,
        lastname:fullname.lastname,
        email,
        password
    });
    const token=user.generateAuthToken();
    res.status(201).json({message:'user registeres succesfully',user,token})
};
module.exports.loginUser=async (req,res)=>{
    try{
        const {email,password}=req.body
        console.log('login attempt for:',email);
        const user=await userModel.findOne({email}).select('password');
        if(!user){
            console.log('invalid password for:',email);
            return res.status(400).json({message:'invalid email or password'});
        }
        const ok=await user.comparePassword(password);
        if(!ok){
            console.log('invalid password for:',email);
            return res.status(400).json({message:'invalid email or password'});
        }
        console.log('password matched for:',email);
        const token=user.generateAuthToken();
        res.cookie('token',token,{httpOnly:true});
        res.status(200).json({message:'login successful',user,token});
    }
    catch(err){
        console.log('login error:',err);
        res.status(500).json({message:'server error!'});
    }
}
module.exports.getUserProfile=async (req,res)=>{
    return res.status(200).json({user:req.user});
}
