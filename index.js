import express from "express";

const app = express();
const PORT = 3001;

//Middleware
app.use(express.json())

//Home Route
app.get("/",(req,res)=>{
    const data={
        "name":"Mohit",
        "age":30
    }
    res.json({
        message:"GET API is workign fine",
        data:data
    })
});

app.post("/data",(req,res)=>{
    const userData= req.body;

    res.json({
        message:"Data received Fine",
        data: userData
    })
});

app.listen(PORT,()=>{
    console.log("Server is running on port 3001");
})