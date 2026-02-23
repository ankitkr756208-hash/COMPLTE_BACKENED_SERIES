import express from 'express';
import mongoose from 'mongoose';
import { userRegister } from './controllers/user.js';


const app=express();
app.use(express.urlencoded({extended:true}))

mongoose.connect(
  "mongodb://localhost:27017/",
  { dbName: "NodejsMastery" }
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get('/',(req,res)=>{
    res.render('index.ejs')
})

app.post("/form-submit",userRegister)

// app.post('/form-submit',async(req,res)=>{
//     // console.log("getting the data from body",req.body);
// try {
//     let user=await User.create(req.body);
//      res.json({
//         message:"User Created  successfully.....!",
//         Newuser:user,
//         success:true,
//     });
// } catch (error){
//     res.json({
//         message:"Error in creating user",
//         success:false,
//     });
    
// }
  
// });


const port=3000;
app.listen(port,()=> console.log(`server is running on ${port}`))