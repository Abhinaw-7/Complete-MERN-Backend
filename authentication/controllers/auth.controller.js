const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken")

async function registerUser(req,res){
    try {
        const {username,email,password}=req.body;
        const normalizedEmail = email?.trim().toLowerCase();

        if (!normalizedEmail) {
            return res.status(400).json({
                message:"Email is required"
            })
        }

        const existingUser = await userModel.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({
                message:"Email already exists"
            })
        }

        const user= await userModel.create({
            username,email: normalizedEmail,password
        })
        const token=jwt.sign({id:user._id},
            process.env.jwt_secret
        )
        res.cookie("token",token)
        res.status(201).json({
            message:"user registered sucessfully",
            user,
            token
        })
    } catch (err) {
        if (err && err.code === 11000) {
            return res.status(409).json({
                message:"Email already exists"
            })
        }

        return res.status(500).json({
            message:"Registration failed"
        })
    }
}


module.exports = {registerUser}
