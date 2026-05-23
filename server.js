const http=require("http");
const handleUser=require("./routes/users");
const Static=require("./data/about");
const handleProduct=require("./routes/product");

const server=http.createServer((req,res)=>{
const start=Date.now();
res.on("finish",()=>{
const duration=start-Date.now();
console.log(`[${new Date().toLocaleString()}]`+`${req.method} ${req.url}`+`${res.statusCode}`+`${duration}ms `);
});


if (req.url=="/"){
res.end("Home");
}
else if (req.url=="/Slow"){
setTimeOut(()=>{res.end("slow Routes");},2000);
}
else if(req.url=="/users"){

handleUser(req,res);
}
else if (req.url=="/products"){
handleProduct(req,res);
}
else if (req.url=="/about" && req.method=="GET"){
res.end(Static.about);
}
else{
res.statusCode=404;
res.end("Route not found");
}
});
server.listen(3001,()=>{console.log("server is running");});
