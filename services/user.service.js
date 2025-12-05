const usermodel=require('../model/user.model');
module.exports.createUser=async({firstname,lastname,email,password})=>{
    if(!firstname|| !email|| !password){
        throw new error('required fields are missing');
    }
    const user=await usermodel.create({
        fullname:{
            firstname,
            lastname
        },
        email,
        password
    })
    return user;
}