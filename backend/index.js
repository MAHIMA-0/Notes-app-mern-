const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const Note=require("./model/Note");

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://dikshyaneupane1107_db_user:ma12hi34ma56@cluster0.qgkdotc.mongodb.net/Notes-db").then(()=>console.log("connected")).catch(()=>console.log(err));

app.get("/",(req,res)=>{
    res.send("API WORKING");
})

app.get("/notes",async(req,res)=>{
    const notes=await Note.find();
    res.json(notes);
})

app.post("/notes",async(req,res)=>{
    const notes=await Note.create({text:req.body});
    res.json(notes);
})

app.put("/notes/:id",async(req,res)=>{
    const {text}=req.body;
    const updatedNotes=await Note.findByIdAndUpdate(req.params.id,{text},{new:true});
    res.json(updatedNotes);
})

app.delete("/notes/:id",async(req,res)=>{
    await Note.findByIdAndDelete(req.params.id);
    res.json({message:"done"});
})

app.listen(5000,()=>console.log("runnig"));

