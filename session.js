var express=require("express")
var app=express()
var s=require("express-session")
app.use(express.static("public"))
var count=0
app.use(
  session({
    secret: "Evariki Cheppaku"
    
    
      

  }),
);
app.get("/",(req,res)=>{
    // res.send("Sucsess by gods grace")
    res.send({ count: req.session.count });
})


app.listen(3000,()=>{
    console.log("Started bro")
})