import express from 'express';
const app=express();
app.get('/',(req,res)=>{
    res.send("hello,welcome")

})
app.listen(3500,()=>{
    console.log("server is runningon port 3500");
})