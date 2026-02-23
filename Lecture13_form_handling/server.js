import express  from 'express';

const app=express();
//from se jo data aata hai usko readable banane ke liye
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.render('index.ejs')
})

app.post('/form-submit',(req,res)=>{
    console.log(req.body)
    res.json({
        message:"Form data received successfully",
        success:true,

    })
})


const port =3000;

app.listen(port,()=> console.log(`server is running on port ${port} `))