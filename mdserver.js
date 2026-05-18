const dns = require("dns")
dns.setServers(["1.1.1.1","8.8.8.8"])
const dotenv = require("dotenv").config()
var express=require("express")
var app=express()
app.use(express.static("public"))
var mongoose=require("mongoose")
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("By God's Grace")
})
// .catch((e)=>{
//     console.log(e)
// })
var Todoschema =mongoose.Schema({
    name:String,
    status:Boolean,
    timeStamp:Date,
})

var TodoModel=mongoose.model("Todo",Todoschema)
app.get("/",(req,res)=>{
    res.send("Hello")
})

// app.post("/addTodo",(req,res)=>{
//     console.log(req)
//     var ntd=new TodoModel({
//         name:req.body.todo,
//         status:true,
//         timeStamp:Date.now()
//     })
//     ntd.save()
// })

app.listen(3800,()=>{
    console.log("Nen Vachesa")
})