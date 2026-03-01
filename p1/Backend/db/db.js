const mongoose = require("mongoose")


async function connectDB(){
    await mongoose.connect("mongodb://localhost:27017/project-1")
    console.log("connect to DB")
}

module.exports = connectDB 