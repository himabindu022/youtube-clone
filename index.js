const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db')

const auth = require('./routes/authroute')
const user = require('./routes/userroute')
const video = require('./routes/videoroute')
const comment = require('./routes/commentroute')

const app = express()
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/api/auth', auth)
app.use('/api/user', user)
app.use('/api/video', video)
app.use('/api/comment', comment)

app.use ((err, req, res, next) => {
    const status = err.status || 500
    const message = err.message || "Something went wrong"

    return res.status(status).json(message)   
})

connectDB()

app.listen(3000,()=> {
    console.log("sevrver running on port 3000")
})


