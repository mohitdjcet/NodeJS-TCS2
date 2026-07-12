// const fs = require("fs");
// import fs from "fs"

// console.log("Start");

// fs.readFile("data.txt","utf8",(err,data)=>{
//     if(err){
//         console.log("Error: ", err.message);
//         return;
//     }
//     console.log("File Content: ");
//     console.log(data)
// })

// console.log("End");

// import fs from "fs"

// console.log("Start");

// const data = fs.readFileSync("data.txt","utf8")
// console.log(data);

// console.log("End");

const fs = require("fs").promises;

async function readData(){

    try{
        const data = await fs.readFile("data.txt", "utf-8");
        console.log(data);
    } catch(err){
        console.log("Error: ", err);
    }
    
}
readData();