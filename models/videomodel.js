const mongoose = require('mongoose');

const videoSChema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    imgUrl: {
        type: String,    
    },
    videoUrl: {
        type: String,
        required: true
    },
    views: {
        type: Number,
        default:0
    },
    tags: {
        type: [String],
        default:[]
    },
    likes: {
        type: [String],
        default:[]
    },
    dislikes: {
        type: [String],
        default:[]
    }

},
{ timestamp: true}
);


videoSChema.index({title: 1})

const Video = mongoose.model("Video", videoSChema)
module.exports = Video