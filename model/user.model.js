const mongoose=require('mongoose');
const jwt = require('jsonwebtoken');

const userSchema=new mongoose.Schema({
    fullname:{
        firstname:{type:String,required:true,minlength:3},
        lastname:{type:String,minlength:3}
    },
    email:{type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    socketid:{
        type:String,
    }
})

userSchema.pre('save',async function() {
    if(this.isModified('password'))
        return;
    this.password=await bcrypt.hash(this.password,10)
})

userSchema.methods.comparepassword=async function (userpassword) {
    return bcrypt.compare(userpassword,this.password);
}

userSchema.methods.generateAuthToken=function(){
    const token=jwt.sign({_id:this._id},process.env.JWT_SECRET,{
        expiresIn:'24'
});
return token;
}

module.exports=mongoose.model('user',userSchema);