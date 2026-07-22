// import fs from "fs";

// // fs.writeFile("data.txt","Hello Mohit\nWelcome to Backend Course",(err)=>{
// //     if(err){
// //         console.log("Error Written file");
// //     }
// //     console.log("File created successfully")
// // })

// // fs.writeFileSync("data.txt","This is Sync Data Written");
// // console.log("File created successfully");

// fs.appendFile("data.txt","\nNew Line Added",(err)=>{
//     if(err){
//         console.log("Error update file");
//         return;
//     }
//     console.log("Data Appended Successfully");
// })

// // fs.unlink("data.txt")

import fs from 'node:fs/promises';
// const fs = require("fs").promises;

async function fileOpr(){
    try{
        await fs.writeFile("demo.txt", "Hello World");
        await fs.appendFile("demo.txt", "\nAppend Data");
        // await fs.unlink("demo.txt");
        await fs.readFile("demo.txt","utf-8",(data))
        console.log("All Opration done",readFile);
    } catch(err){
        console.log("Error", err);
    }
}
fileOpr();