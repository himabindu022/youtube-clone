const express = require("express");

const route = express.Router()
const verifyToken = require('../verifyToken')

const { addComment, getComment, getComments, updateComment, deleteComment } = require('../controllers/commentcontroller')

route.post('/', verifyToken , addComment)
route.get('/:id', verifyToken, getComment)
route.get('/', verifyToken, getComments)
route.patch('/update/:id', verifyToken, updateComment)
route.delete('/delete/:id', verifyToken, deleteComment)


module.exports = route