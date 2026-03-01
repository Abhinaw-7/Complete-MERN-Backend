const mongoose = require("mongoose")


async function connectDB(){
    await mongoose.connect("mongodb://localhost:27017/test1")
    console.log("connected to databse test1");
    
}
module.exports =connectDB