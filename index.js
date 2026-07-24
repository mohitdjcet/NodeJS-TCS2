//OS Module

// const os = require("os");
// console.log(os.platform());
// console.log(os.arch());
// console.log((os.freemem()/1024/1024/1024).toFixed(2),"GB");
// console.log(os.cpus());
// console.log(os.hostname());

//events core Module

const { EventEmitter } = require("events");

const myEmmitter = new EventEmitter();

// //Listener regiter
// myEmmitter.on("greet",()=>{
//     console.log("Hello Mohit");
// })

// myEmmitter.emit("greet")

// myEmmitter.once("userLogin",(user)=>{
//     console.log(`Guest has logged in`);
// });

// myEmmitter.once("userLogin",(user)=>{
//     console.log(`Guest has logged in ${user}`);
// });

// myEmmitter.emit("userLogin","Mohit")
// myEmmitter.emit("userLogin","Rohit")

//Listener regiter
myEmmitter.on("error",(err)=>{
    console.log("error: ", err.message);
})

myEmmitter.emit("error", new Error("Something went wrong"))