const multer = require("multer")
const fs = require('fs');

const uploadDir = './upload';

if(!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir)
    console.log('Upload folder created');
}

const storage = multer.diskStorage({
    destination: (req,file, cb) => {
        cb(null, './upload')
    },
    filename: (req,file, cb) => {
        const originalName = file.originalname
        cb(null, originalName)
    }
})

const fileFilter = (req,file, cb) => {

    const allowedTypes = ['video/mp4', 'video/webm'];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only video files are allowed'), false);
    }
}

const upload = multer({storage, fileFilter})

module.exports = upload