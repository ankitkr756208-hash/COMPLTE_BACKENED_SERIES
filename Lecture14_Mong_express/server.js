import express from "express";
import mongoose from "mongoose";

const app = express();

mongoose.connect(
  "mongodb://localhost:27017/",
  { dbName: "NodejsMastery" }
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const port = 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
