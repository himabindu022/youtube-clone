const mongoose = require('mongoose');

const userSChema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    img: {
        type: String,    
    },
    subscribers: {
        type: Number,
        default: 0
    },
    subscribedUsers: {
        type: [String]
    }
},
{ timestamp: true}
);

const User = mongoose.model("User", userSChema)
module.exports = User