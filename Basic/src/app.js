//server create karna
const express=require("express")

const app=express()
app.use(express.json())
const notes=[]
/* title ,description*/
app.get('/notes',(req,res)=>{
    
    
    res.status(200).json({
        message:"notes fetched sucessfully",
        notes:notes
    })
})
app.post('/notes',(req,res)=>{
    notes.push(req.body)
    
    res.status(201).json({
        message:"notes created sucessfully",
        
    })
})
app.patch('/notes/:index',(req,res)=>{
 const index= req.params.index
 const description= req.body.description

 notes[index].description=description
 console.log("Index:", index)
console.log("Before Update:", notes[index])

 res.status(200).json({
    message:"note updated successfully"
    
 })
});
app.delete('/notes/:index',(req,res)=>{
    const index= req.params.index // id delete hoga
    delete notes[index]
    res.status(200).json({
        messagess:"notes deleted sucessfully"
    })
})
module.exports=app