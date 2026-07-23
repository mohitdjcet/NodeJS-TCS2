//path

// const path = require("path");

// const filepath = path.join(__dirname,"data","demo.txt");
// console.log(filepath);
// console.log(__dirname);

// const file = "/Users/mohitkumar/Desktop/NodeJS/index.js"
// console.log(path.basename(file));

// console.log(path.extname("data.txt"));

// const fullpath = path.resolve("files","data.txt");
// console.log(fullpath);

const fs = require("fs");
const path = require("path");

const filepath = path.join(__dirname,"data","data.txt");
// console.log(filepath);

fs.readFile(filepath,"utf8",(err,data)=>{
    if(err){
        console.log("Error",err);
        return
    }
    console.log(data);
});




