import express from 'express'

const app=express();

let prd=[
    {title:"iphone14",price:120000},
    {title:"samsung galaxy s23",price:90000},
    {title:"oneplus 11r",price:45000},
]

app.get('/',(req,res)=>{
    let name="Ankit kumar"
    res.render('index.ejs',{name,prd})
})

const port=3000;

app.listen(port,()=> console.log(`Server is running on port${port}`));

