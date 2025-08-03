const User = require('../models/usermodel');
const Video = require('../models/videomodel')

const updateUser = async(req, res, next) => {
    try {
        const { name, img } = req.body 
        const { id } = req.params

        const user = await User.findById(id)

        if (!user) {
            res.status(404).json('user not found')
        }

        const data = {
            ...req.body,
            _id: id,  
        }

        const newData = await User.findOneAndUpdate({ _id:id}, data , {new:true} )
        console.log(newData)
        res.status(200).json({'message': newData})

    } catch (error) {
        console.log(error)
        next(error)
    }
};

const getUser = async(req, res, next) => {
    try {
        const { id } = req.params
        const user = await User.findById(id)

        if(!user) {
            res.status(404).json(' no user found')
        }

        res.status(200).json({'message': user})
    } catch (error) {
        console.log(error)
        next(error)
    }
}


const deleteUser = async(req, res, next) => {
    try {
        const { id } = req.params

        const user = await User.findById(id)

        if(!user) {
            res.status(400).json("no user found")
        }

        res.status(200).json({message:'successfully deleted', user})
    } catch (error) {
          console.log(error)
        next(error)
    }
}


const subscribe = async(req, res, next) => {
    try {
        const { id } = req.params
        const user = await User.findById(id)

        if(!user) {
            res.status(403).json({message:'Already subsripbed'})
        }

        user.subscribedUsers = id

        const newData = await User.findOneAndUpdate({_id:id} , user, {new:true})
        console.log(newData)
        res.status(200).json({message:'subscription successfull', newData, user})


    } catch (error) {
          console.log(error)
        next(error)
    }
}

const unsubscribe = async(req, res, next) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id)

        if(!user) {
            res.status(404).json({message:'no data found'})
        }

        user.subscribedUsers = user.subscribedUsers.filter((each) => each.toString() !== id.toString())
       
        await user.save()
      
        res.status(200).json({ message: 'Unsubscribed successfully', user });
    } catch (error) {
          console.log(error)
        next(error)
    }
}

const like = async(req, res, next) => {
    try {

        console.log(req.user._id)
        const { id } = req.params;

        const video = await Video.findById(id)

        if(!video) {
            res.status(404).json({message:'videos not found'})
        }

        if( video.likes.includes(req.user._id)) {
             return res.status(400).json({ message: 'You already liked this video' });
        }

        video.dislikes = video.dislikes.filter(uid => uid.toString() !== userId.toString());

        video.likes.push(req.user._id);

        await video.save();

        res.status(200).json({ message: 'Liked this video successfully', video });

    } catch (error) {
        console.log(error)
        next(error)
    }
}


// const dislike = async(req, res, next) => {
//     try {
        
//     } catch (error) {
//           console.log(error)
//         next(error)
//     }
// }



module.exports = {
    updateUser,
    deleteUser,
    getUser,
    subscribe,
    unsubscribe,
    like,
}