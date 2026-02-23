// console.log("Building server in nodejs");

import http from 'http';

const server =http.createServer((req,res)=>{
    res.end("Hello from my first server created by me");
});
const port=3000;
server.listen(port,()=> console.log(`server is running on port ${port}`))