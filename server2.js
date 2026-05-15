var express=require("express")
var app=express()
var fs=require("fs")
app.set("view engine","pug")
app.listen(3700,()=>{
    console.log("Port Running")
})

app.get("/",(req,res)=>{
    res.send("Jesus")
})
app.get("/movies",(req,res)=>{
    var fd=fs.readFileSync("movies.json").toString()
    var movies=JSON.parse(fd)
    res.render("movies",{movies})
    // res.send(movies)
})