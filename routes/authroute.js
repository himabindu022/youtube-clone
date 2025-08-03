const express = require("express");

const route = express.Router()

const {
    signup,
    signin
} = require('../controllers/authcontroller')

route.post('/signup',  signup)
route.post('/signin',  signin)


module.exports = route