import mongoose from "mongoose";
import express from "express";

const app = express();
const PORT = 3001;

app.use(express.json())

//DB connect
mongoose.connect("mongodb://localhost:27017/myApp")
  .then(()=> console.log("MongoDB Connected"))
  .catch(err=> console.log("Error", err))

//Schema
const userSchema = new mongoose.Schema({
  name: {type:String,required:true},
  age: Number,
  email: {type:String, unique:true}
})

//Model
const User = mongoose.model("User",userSchema)

//Create API
app.post("/users", async (req,res)=>{
  const user = new User(req.body);
  const saved = await user.save();
  res.json(saved);
})

//READ API
app.get("/users", async (req,res)=>{
  const users = await User.find();
  res.json({
    message:"Users Details",
    data: users
  });
})

//Read API based on ID
app.get("/users/:id", async (req,res)=>{
  const user = await User.findById(req.params.id);
  res.json(user);
})

//Update
app.put("/users/:id", async (req,res)=>{
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  )
  res.json(updated);
})

//Deleted
app.delete("/users/:id", async (req,res)=>{
  await User.findByIdAndDelete(req.params.id);
  res.json({
    message:"Deleted User"
  });
})

app.listen(PORT,()=>{
  console.log("Server running on 3001");
})