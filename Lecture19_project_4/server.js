import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRouter from './Routes/user.js'
import contactRouter from './Routes/contact.js'
import { config } from "dotenv";

const app = express();

app.use(bodyParser.json());

// .evn setup
config({path:'.env'})

// user Router
app.use("/api/user",userRouter);

// contact Router 
app.use('/api/contact',contactRouter)


// home route
app.get("/", (req, res) => {
  res.json({ message: "This is home route working" });
});






mongoose.connect(
  "mongodb://localhost:27017/",
  { dbName: "NodejsMastery" }
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));





const port=3000;
app.listen(port,()=>console.log(`server is running on ${port}`))
