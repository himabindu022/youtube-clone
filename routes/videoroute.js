const express = require("express");

const route = express.Router()
const verifyToken = require('../verifyToken')
const upload = require('../multer')

const { addVideo, getVideo, getVideos, updateVideo, deleteVideo, addview, random, latestVideos, subscribedUsers } = require('../controllers/videocontroller');

route.post('/', verifyToken, upload.single('videoUrl'), addVideo)
route.get('/get', verifyToken, getVideos)
route.get('/get/:id', verifyToken, getVideo)
route.patch('/update/:id', verifyToken, upload.single('videUrl'), updateVideo)
route.delete('/del/:id',verifyToken, deleteVideo)
route.patch('/view/:id', verifyToken, addview)
route.get('/search', verifyToken, random)
route.get('/latest', verifyToken, latestVideos)
route.get('/subscribe', verifyToken, subscribedUsers)


module.exports = route