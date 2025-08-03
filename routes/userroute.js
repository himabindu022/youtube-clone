const express = require("express");

const route = express.Router()
const verifyToken = require('../verifyToken')

const { updateUser, getUser, deleteUser, subscribe, unsubscribe, like } = require('../controllers/usercontroller')

route.patch('/update/:id', verifyToken, updateUser)
route.get('/get/:id', verifyToken, getUser)
route.delete('/del/:id', verifyToken,deleteUser)
route.patch('/sub/:id', verifyToken , subscribe)
route.patch('/unsub/:id', unsubscribe)
route.patch('/like/:id', verifyToken, like)
//route.patch('/dislike/:id', dislike)

module.exports = route