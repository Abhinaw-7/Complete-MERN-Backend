const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

async function registerUser(req, res) {
  try {
    const { username, email, password, role = "user" } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
      $or: [
        { username },
        { email }
      ]
    })

    if (isUserAlreadyExists) {
      return res.status(409).json({ message: "user already exists" })
    }

    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
      username,
      email,
      password: hash,
      role
    })

    const token = jwt.sign({
      id: user._id,
      role: user.role,
    }, process.env.jwt_secret)

    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // Set to true in production if using HTTPS
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error("Registration error:", error)

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message)
      return res.status(400).json({ message: "Validation error", errors: messages })
    }

    res.status(500).json({ message: "Internal server error", error: error.message })
  }
}

async function loginUser(req, res) {
  const { username, email, password } = req.body;
  const user = await userModel.findOne({
    $or: [
      { username },
      { email }
    ]
  })
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" })
  }
  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    return res.status(401).json({ message: "invalid crendentials" })
  }

  const token = jwt.sign({
    id: user._id,
    role: user.role
  }, process.env.jwt_secret, {
    expiresIn: "1d"
  })

  res.cookie('token', token, {
    httpOnly: true,
    secure: false,
    maxAge: 24 * 60 * 60 * 1000
  })

  res.status(200).json({
    message: "login successfully",
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  })

}

module.exports = { registerUser, loginUser }