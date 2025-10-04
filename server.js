const http = require("http");
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) =>{
    if(req.url === "/"){
        res.write("Hello server! this is home page");
        res.end();
    }else if(req.url === "/about"){
        res.write("This is abour page");
        res.end();
    }else{
        res.write("Page not found");
        res.end();
    }
});

server.listen(port, () =>{
    console.log("server is running on port", port);
});
