const express = require('express');
const authController = require("../controllers/auth.controller")

const routes = express.Router();

//api/auth/register

routes.post('/register', authController.registerUser)
routes.post('/login', authController.loginUser)
module.exports = routes;