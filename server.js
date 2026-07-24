//HTTP code module

const http = require('http');

const server = http.createServer((req,res)=>{
    res.writeHead(200, {"Content-Type":"text/plain"});
    res.end("Hello from Node Server")
});

server.listen(3001,()=>{
    console.log("Server is running port 3001");
})