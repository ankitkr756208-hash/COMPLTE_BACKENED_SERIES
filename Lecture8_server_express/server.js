import express from 'express';

const app=express();

app.get('/',(req,res)=>{
    res.send('<h1> Welcome to my first express server </h1>');
})

app.get('/Home',(req,res)=>{
    res.send('<h1>Ankit kumar ka ghar hi</h1>');
})
app.get('/about',(req,res)=>{
    res.send('<h1> This is about page of Ankit kumar</h1>');
})



const port=1000;
app.listen(port,()=> console.log(`server is running on port ${port}`));



