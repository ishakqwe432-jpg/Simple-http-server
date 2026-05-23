const users=require("../data/users");
function handleUsers(req,res){
if(req.method=="GET"){
res.setHeader("Content-Type","application/json");
res.end(JSON.stringify(users));

}
else if(req.method=="POST"){
res.end("User created !");
}
else{
res.statusCode=405;
res.end("Method not allowed");
}
}
module.exports=handleUsers;
