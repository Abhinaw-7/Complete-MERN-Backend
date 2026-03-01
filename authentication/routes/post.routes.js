const express= require('express')
const jwt=require("jsonwebtoken");
const userModel = require('../models/user.model');

const router= express.Router();
router.post("/create",async(req,res)=>{
   const token = req.cookies.token
   if(!token){
   return res.status(401).json({
        message:"unauthorised"
    })
    
   }
   try{
   const decoder= jwt.verify(token,process.env.jwt_secret)
   const user=await userModel.findOne({
    _id:decoder.id
   })
   }catch(err){
    return res.status(401).json({
        message:"unautorised                                        "
    })
   }
   
    res.send("post created successfully")
})

module.exports=router