const jwt = require('jsonwebtoken')
const User =  require('./models/usermodel')

const verifyToken = async(req, res, next) => {
    try {
        const token = req.cookies.access_token

        if (!token) {
            res.status(400).json("invalid token")
        }

        const decoded = jwt.verify(token, "fshdfeyuwye",{expiresIn: '1d'})

        const user = await User.find({_id: decoded})

        req.user = user
        next()
    } catch (error) {
        console.log(error)
        next(error)
    }
}


module.exports = verifyToken