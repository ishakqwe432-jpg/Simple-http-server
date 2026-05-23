const products=require("../data/product");
function handleProducts(req,res){
res.end(JSON.stringify(products));
}
module.exports=handleProducts;
