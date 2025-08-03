const mongoose = require('mongoose');

const commentSChema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    videoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Video',
        required: true
    },
    description: {
        type: String,
        required: true
    },
},
{ timestamp: true}
);

const Comment = mongoose.model("Comment", commentSChema)
module.exports = Comment