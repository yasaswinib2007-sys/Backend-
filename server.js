var express=require("express")
var app=express()
var bodyParser=require("body-parser")
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))
app.use(express.static("public"))
app.get("/sum",function(req,res){
    var p=+req.query.a
    var q=+req.query.b
    res.send(p+q)
})

app.listen(3600,()=>{
    console.log("Hlo")
})

app.get("/add/:a/:b",(req,res)=>{
console.log("Add")
var p=+req.params.a
var q=+req.params.b
res.send(p+q)
})

// app.get("/form",(req,res)=>{
//     res.sendFile(__dirname+"/public/form.html")
// })
let count=0
app.get("/count",(req,res)=>{
    
    res.send(count)
})

app.get("/inc",(req,res)=>{
    res.send(++count)
})


app.get("/dec",(req,res)=>{
    res.send(--count)
}) 

// app.get("/Issue",(req,res)=>{
//     res.sendFile(__dirname+"/public/form1.html")
// })

app.post("/Issue",(req,res)=>{
    console.log(req.body)
    
    res.send("Form submitted successfully")
})