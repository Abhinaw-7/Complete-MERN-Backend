const express = require("express");
const multer = require("multer");
const uploadFile = require("../services/storage.services");
const postModel = require("../models/post.model");
const cors = require("cors")


const app = express();
app.use(express.json());// for json data
app.use(cors())
const upload = multer({storage:multer.memoryStorage() })// for images

app.post('/create-post',upload.single("image"), async(req,res)=>{
    console.log(req.body);
    console.log(req.file)
    const result = await uploadFile(req.file.buffer)
    console.log(result);

    const post= await postModel.create({
        image:result.url,
        caption:req.body.caption 
                                   
    })
    return res.status(201).json({
        message:"post created successfully",
        post
    })
})
app.get("/posts",async(req,res)=>{
    const posts= await postModel.find()

    res.status(201).json({
        message:"All posts are featched successfully",
        posts
    })
})

module.exports= app;