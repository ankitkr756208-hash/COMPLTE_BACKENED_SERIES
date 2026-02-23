import express from 'express';
import path from 'path';


const app=express();

const products=[
    {title:"iphone14",price:120000},
    {title:"samsung galaxy s23",price:90000},
    {title:"oneplus 11r",price:45000},

];

//send response
app.get('/',(req,res)=>{
    // res.json({
    //     message: "Fetched all products ",
    //     jo_chahe: "de sakte hai ankit",
    //     products: products,
        
    // });
    // res.send('<h1> Welcome to my express server </h1>');
const dir=path.resolve();
// console.log("my path = ",dir)

const url=path.join(dir,'/index.html');
console.log("full apth =",url)
 res.sendFile(url);

});




const port=3000;
app.listen(port,()=> console.log(`server is listening on port ${port}`))