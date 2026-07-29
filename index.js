// const chalk = require("chalk");

// console.log(chalk.red("Hello Mohit"))

// function greet(name,callback){
//     console.log("Hello"+ name);
//     callback()
// }
// function sayBye(){
//     console.log("GoodBye !");
// }

// greet("Mohit",sayBye)

// console.log("Start");
// setTimeout(function(){
//     console.log("Task Complete");
// },2000);
// console.log("End");

// import axios from "axios";

async function getUsers(){
    try{
        // const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        console.log(data);
    } catch(error){
        console.log("Error: ", error.message);
    }
}
getUsers()

