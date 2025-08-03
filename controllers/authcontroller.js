const mongoose = require('mongoose');
const User = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')


const signup = async(req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name ||!email ||!password) {
            res.status(400).json('Must fill all the field   s')
        }

        const user = await User.findOne({email: email});

        if (user) {
            res.status(403).json('User already registred')
        }

        const hashedPassword = await bcrypt.hash(password, 8);
        
        const data = {
            ... req.body,
            password: hashedPassword
        }

        const newUser = await User.create(data)
        console.log(newUser)

        res.status(200).json('message', {data:  newUser})


    } catch (error) {
        next(error)
        console.log(error)
    }
}


const signin = async(req, res, next) => {
    try {
        const { email, password} = req.body;

        const user = await User.findOne({email:email});

        if (!user) {
             res.status(404).json(' No User found')
        }

        const verifyPassword = await bcrypt.compare(password, user.password)

        if (!verifyPassword ) {
            res.status(400).json('Password not matched')
        }

        const token = jwt.sign({_id:user._id}, "fshdfeyuwye", {expiresIn: '1d'})

        //res.status(200).json({'login successfully': token , data:user})

          res.cookie('access_token', token, {
            httpOnly: true,
            secure: false, // set to true in production with HTTPS
            sameSite: 'strict'
        });

        res.status(200).json({ message: 'Login successful', token, user });
    } catch (error) {
        next(error)
        console.log(error)
    }
}



module.exports = {
    signup,
    signin
}