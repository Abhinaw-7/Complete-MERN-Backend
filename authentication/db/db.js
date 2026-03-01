const mongoose = require('mongoose');
const userModel = require("../models/user.model");


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        await userModel.init();
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("database connection error", err);
    }
}
module.exports = connectDB
