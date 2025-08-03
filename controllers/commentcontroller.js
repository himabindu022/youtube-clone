const Comment = require('../models/commentmodel')
const User = require('../models/usermodel')
const Video = require('../models/videomodel')

const addComment = async(req, res, next) => {
    try {
        const { userId, videoId, description} = req.body;

        const user = await User.findById(userId)

        if(!user) {
            res.status(404).json({message:'user not found'})
        }

        const video = await Video.findById(videoId)

        if(!video) {
            res.status(404).json({message:'videos not found'})
        }

        const newcomment = await Comment.create(req.body)
        res.status(200).json({message:'created successfully', newcomment})
        
    } catch (error) {
          console.log(error)
        next(error)
    }
}

const getComment = async(req, res, next) => {
    try {
        const comment = await Comment.findById(req.params.id)

        if(!comment) {
            res.status(404).json({message:'comment not found'})
        }

        res.status(200).json({message:'comment found', comment})
        
    } catch (error) {
          console.log(error)
        next(error)
    }
}

const getComments = async(req, res, next) => {
    try {
        const comments = await Comment.find({})

        if(!comments) {
            res.status(404).json({message:'comment not found'})
        }

        res.status(200).json({message:'comment found', comments})
         
    } catch (error) {
          console.log(error)
        next(error)
    }
}

const updateComment = async(req, res, next) => {
    try {
         const { userId, videoId, description} = req.body;

        const user = await User.findById(req.user._id)

        if(!user) {
            res.status(404).json({message:'user not found'})
        }

        const video = await Video.findById(videoId)

        if(!video) {
            res.status(404).json({message:'videos not found'})
        }

        const data = {
            ...req.body
        }

        const newcomment = await Comment.findByIdAndUpdate({videoId:videoId},data, {new:true})
        res.status(200).json({message:'updated successfully', newcomment})
        
    } catch (error) {
          console.log(error)
        next(error)
    }
}

const deleteComment = async(req, res, next) => {
    try {
        const { id } = req.params
        const comment = await Comment.findById(id)

        if(!comment) {
            res.status(404).json({message:'user not found'})
        }

        const newcomment = await Comment.findByIdAndDelete(comment)
        res.status(200).json({message:'deleted successfully', newcomment})
        
    } catch (error) {
          console.log(error)
        next(error)
    }
}


module.exports = {
    addComment,
    getComment,
    getComments,
    updateComment,
    deleteComment
}