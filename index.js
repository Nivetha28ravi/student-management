const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/college").then(function(){
    console.log("Connected to DB");
}).catch(function(){
    console.log("Failed to conect to DB");
})

const Student = mongoose.model("Student",{
    name: String,
    age:Number,
    course:String,
    status:String
},"student");


app.get("/studlist",function(req,res){
    Student.find().then(function(retdata){
        res.send(retdata)
    })
})

app.post("/addstud",function(req,res){
    var newstud = req.body.newstud
    
    const newStud = new Student({
        name:newstud.name,
        age:newstud.age,
        course:newstud.course,
        status:newstud.status
    })
      
      newStud.save().then(()=>console.log("Student Added"))
})

const PORT = process.env.PORT || 3003
app.listen(PORT,function(){
    console.log("Server Started!")
})