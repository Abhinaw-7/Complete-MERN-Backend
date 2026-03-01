const express = require('express');
const noteModel = require('../models/note.model');

const app= express();
app.use(express.json())
//post /notes=>create a note
// get /notes => to get the data of a notes
// Delete /delete/:id=> to delete a note
// patch  /patch/:id=> to update a note
 

app.post("/notes", async (req, res) => {
   try {
    console.log(req.body)
       const data = req.body
       await noteModel.create({
           title: data.title,
           description: data.description
       })
       res.status(201).json({ message: "note created successfully" })
   } catch (error) {
       console.log(error)
       res.status(500).json({ message: "Internal server error" })
   }
})
app.get("/notes",async(req,res)=>{
    const notes= await noteModel.find()
    res.status(201).json({message:"notes featched sucessfully",
        notes:notes
    })
})
//find by id
app.get("/notes/:id",async(req,res)=>{
    const id = req.params.id
    const data=req.body
    const notes=await noteModel.findById(id)
    res.status(200).json({
        message:"note found by id",
        
        description:data.title,
        
    })
})
app.delete("/notes/:id",async(req,res)=>{
    const id = req.params.id
    await noteModel.findOneAndDelete({
        _id: id
    })
    res.status(201).json({
        meassage:"note deleted sucessfully"
    })
})
app.patch("/notes/:id", async(req,res)=>{
    const id=req.params.id
    const description= req.body.description
    await noteModel.findOneAndUpdate(
       { _id: id}, {description:description})
    res.status(200).json({
        message:"note updated sucessfully"
    })
})
app.patch("/notes/:id",async(req,res)=>{
    const id=req.params.id
    const data=req.body
   await noteModel.findByIdAndUpdate(
  id,
  data,
  { new: true }
);
    res.status(200).json({
        message:"message updated"
    })
})


module.exports=app