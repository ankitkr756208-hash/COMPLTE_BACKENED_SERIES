import http from 'http';

const server=http.createServer((req,res)=>{
    // console.log(req.url)
// res.end('<h1> Welcome to my first routing page </h1>');
    if(req.url=='/wdm'){
        res.end("Welcome to Ankit kumar");
    } else if(req.url=='/srk'){
        res.end("Welcome to SRK page");
    }
     else {
        res.end("404 page not found");
     }


})

const port=1000;
server.listen(port,()=> console.log(`server is running on port ${port}`));