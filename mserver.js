 var express=require("express")
 var app=express()
 var mongoose=require("mongoose")

    // res.send("Nen Vachesa")
 
//  mongoose.connect("mongodb+srv://yasaswini:yashu123@yasaswini.ad84ofx.mongodb.net/?appName=yasaswini")
//  .then(()=>{
//     console.log("By God's Grace")
//  })


 var TodoSchema =mongoose.Schema({
    title:String,
    status:String,
    timeStamp:Date,
 })

 var TodoModel=mongoose.model("Todo",TodoSchema)

 app.get("/",(req,res)=>{
    console.log("Started Again")
    res.send("Nen Vachesa")
 })

 app.listen(3700,()=>{
    console.log("Ab aaya hu")
 })