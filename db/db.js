const mongoose =require ('mongoose')
function connectDB(){
    mongoose.connect(process.env.DB_CONNECT).then(()=>{
    console.log("db connected successfully");
  }).catch((err)=>{
    console.log("db coonection failed",err);
})
}
module.exports=connectDB;
