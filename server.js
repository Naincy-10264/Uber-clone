require('dotenv').config();

const http=require('http');
const app=require('./app');
const port=process.env.PORT || 5000; // if 3000 is busy then alternate 5000 will run (its like backup)
const server=http.createServer(app);
server.listen(port,()=>{
    console.log(`server is running on ${port}`);
});