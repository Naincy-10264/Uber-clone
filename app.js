const userRoutes = require('./routes/user.routes');
require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./db/db');
const cors=require('cors');
const cookieParser=require('cookie-parser');
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

connectDB();

app.get('/', (req,res)=>{
    res.send("hii i am home page");
})
app.use('/users',userRoutes);

module.exports = app;
