import express from "express";

const app = express();

// app.use("/static",express.static("public"))

app.get("/data",async (req,res,next)=>{
  try{
    throw new Error("Async went wrong")
  } catch(error){
    next(error);
  }
})

app.use((err,req,res,next)=>{
  console.log(err.message);
  res.status(500).json({
    success:false,
    message: err.message
  })
})

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});
