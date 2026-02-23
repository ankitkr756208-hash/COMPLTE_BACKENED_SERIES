import express from 'express'
import mongoose from 'mongoose';
import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary';
import path from 'path';


const app=express();
app.use(express.urlencoded({extended:true}))

mongoose.connect(
  "mongodb://localhost:27017/",
  { dbName: "NodejsMastery" }
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

//rendering login file
app.get('/',(req,res)=>{
    res.render('login.ejs',{url:null})
})

//rendering regiter file
app.get('/register',(req,res)=>{
    res.render('register.ejs',{url:null})
})

const storage = multer.diskStorage({
//   destination: './public/upload',
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now()  + path.extname(file.originalname);
    cb(null, file.fieldname+ "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage })

//mongoose connected schema
const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    filename:String,
    public_id: String,
    imgUrl:String
});

const User=mongoose.model("User",userSchema)

// Configuration
    cloudinary.config({ 
        cloud_name: 'dbu5ovlnu', 
        api_key: '224557582314879', 
        api_secret: 'cjYy3AqR6j65WOq3x6KBC-soIxE' 
    });

    app.post('/register', upload.single('file'), async (req, res) =>{
        const file=req.file.path;

        const {name,email,password}=req.body;

        const cloudinaryRes=await cloudinary.uploader.upload(file,{
            folder:"Nodejs_Mastery_course"
        })
//registering user
        const db=await User.create({
            name,
            email,
            password,
      filename:file.originalname,
      public_id:cloudinaryRes.public_id,
      imgUrl: cloudinaryRes.secure_url,
});
res.redirect('/')
// res.render("register.ejs",{url:cloudinaryRes.secure_url})


        // res.json({message:'file uploaded succesfully',cloudinaryRes})
});
app.post('/login',async(req,res)=>{
    const {email,password}=req.body;

    let user=await User.findOne({email})
    if(!user) res.render("login.js")
    else if(user.password !=password){
        res.render("login.ejs")
}
else {
    res.render('profile.ejs',{User})
}
});



const port=3000;
app.listen(port,()=>console.log(`server is running on ${port}`))