const mongoose = require("mongoose");

const userSchemas=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,

    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user","artist"],
        default:"user"
    }
})

const userModel = mongoose.model("user",userSchemas)
module.exports =userModel;