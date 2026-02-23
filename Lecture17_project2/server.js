import express from 'express'
import mongoose from 'mongoose';
import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary';
import path from 'path';


const app=express();

mongoose.connect(
  "mongodb://localhost:27017/",
  { dbName: "NodejsMastery" }
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

//rendering ejs file
app.get('/',(req,res)=>{
    res.render('index.ejs',{url:null})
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
const imageSchema=new mongoose.Schema({
    filename:String,
    public_id: String,
    imgUrl:String
});

const File=mongoose.model("cloudinary",imageSchema)

// Configuration
    cloudinary.config({ 
        cloud_name: 'dbu5ovlnu', 
        api_key: '224557582314879', 
        api_secret: 'cjYy3AqR6j65WOq3x6KBC-soIxE' 
    });

    app.post('/upload', upload.single('file'), async (req, res) =>{
        const file=req.file.path

        const cloudinaryRes=await cloudinary.uploader.upload(file,{
            folder:"Nodejs_Mastery_course"
        })

        const db=await File.create({
      filename:file.originalname,
      public_id:cloudinaryRes.public_id,
      imgUrl: cloudinaryRes.secure_url,
});
res.render("index.ejs",{url:cloudinaryRes.secure_url})


        // res.json({message:'file uploaded succesfully',cloudinaryRes})
});




const port=3000;
app.listen(port,()=>console.log(`server is running on ${port}`))