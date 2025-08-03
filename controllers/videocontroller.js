const mongoose = require('mongoose')
const Video = require('../models/videomodel')
const User = require('../models/usermodel')


const addVideo = async(req, res, next) => {
    try {
        const { title, description, imgUrl, videoUrl} = req.body

        const user = await User.findById(req.body.userId)

        if(!user) {
            res.status(404).json({message:'user no found'})
        }

        if (!req.file) {
            return res.status(400).json({ message: 'Video file is required' });
        }

        const videofile = req.file
        console.log(videofile)

        const newVideo = await Video.create({
            title,
            description,
            imgUrl,
            videoUrl: req.file.path || '',
            userId: user._id
        })

        res.status(201).json({message:'created video', newVideo})

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const getVideo = async(req, res, next) => {
    try {
        const { id } = req.params
        const video = await Video.findById(id)

        if (!video) {
            return res.status(400).json({ message: 'No Video found' });
        }

        return res.status(200).json({ message: 'Video found' , video});

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const getVideos = async(req, res, next) => {
    try {
        
        const videos = await Video.find({})

        if (!videos) {
            return res.status(400).json({ message: 'No Video found' });
        }

        return res.status(200).json({ message: 'Video found' , videos});
    } catch (error) {
        console.log(error)
        next(error)
    }
}

const updateVideo = async(req, res, next) => {
    try {
        const user = req.user;

        const { title, description, imgUrl, videoUrl} = req.body

        const { id } = req.params

        const video = await Video.findById(id)

        if(!video) {
            res.status(404).json({message:'user no found'})
        }
        
        const updatedData = {
            ...req.body   
        } 

        if (req.file) {
            updatedData.videoUrl = req.file.path;
        }

        const newVideo = await Video.findOneAndUpdate({_id: id}, updatedData, {new: true})

        res.status(200).json({message:'updated video', newVideo})
    } catch (error) {
        console.log(error)
        next(error)
    }
}


const deleteVideo = async(req, res, next) => {
    try {
        const { id} = req.params
        const video = await User.findOneAndDelete(id)

        if(!video) {
            res.status(404).json({message:'user no found'})
        }
        
        res.status(404).json({message:'deleted successfully', video})  

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const addview = async(req, res, next) => {
    try {
        const { id} = req.params

        const video = await Video.findOne({_id:id})

        if (!video) {
            res.status(404).json({message:'user no found'})
        }

        const data = {}

        data.views  = video.views+1

        const updatedData = await Video.findOneAndUpdate({_id:id}, data, {new:true})

        res.status(200).json({message:'view updated', updatedData})

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const random = async(req, res, next) => {
    try {
        const { title } = req.query

        const videos = await Video.aggregate([
            {
                $match: {
                    title: { $regex: title, $options:"i" }
                }
            },
            { 
                $sample: { size: 10 } 
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    videoUrl: 1,
                    imgUrl: 1,
                    views: 1,
                    tags: 1
                }
            }
        ])

        if (videos.length === 0) {
            return res.status(404).json({ message: "No videos found" });
        }

        res.status(200).json({ message: " fechind data successfully ", videos})
        
    } catch (error) {
        console.log(error)
        next(error)
    }
}


const latestVideos = async(req, res, next) => {
    try {
        const videos = await Video.find({})

        if (!videos) {
            return res.status(404).json({ message: "No videos found" });
        }

        const latestVideos = videos.sort((a,b) => (b,a))

        return res.status(200).json({ message: "latest videos found", latestVideos });

    } catch (error) {
        console.log(error)
        next(error)
    }
}

const subscribedUsers = async( req, res, next) => {
    try {
        
        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(404).json({ message: "No users found" });
        }

        const subscribedchannels = user.subscribedUsers

        const list = await Promise.all(
            subscribedchannels.map((each)=> Video.find({userId: each}))
        )

        res.status(200).json({ message: "Fetched subscribed videos", list });

    } catch (error) {
        console.log(error)
        next(error)
    }
}


module.exports = {
    addVideo,
    getVideo,
    getVideos,
    updateVideo,
    deleteVideo,
    addview, 
    random,
    latestVideos,
    subscribedUsers
}