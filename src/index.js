import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js"
import router from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000

//Middleware
app.use(express.json())

//Rotes
app.use("/users",router)

//Home Route
app.get("/",(req,res)=>{
  res.json({
    message:"Express+MD CRUD API"
  })
})

//Start server
app.listen(PORT, async () => {
  await connectDB()
  console.log("Server is running on port 3001");
});
