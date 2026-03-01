const mongoose = require("mongoose");




const userSchema= new mongoose.Schema({
    username:String,
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:String
})
// to create a tken for the user
const userModel=mongoose.model("user",userSchema);

module.exports=userModel;
