import userModel from "../models/User.js";
import genrateToken from "../utils/genrateToken.js";
import TryCatch from "../utils/tryCatch.js";
import bcrypt from "bcrypt"

export const registerUser = TryCatch(async(req,res)=>{
    const {name,email,password} = req.body;

    let user = await userModel.findOne({email})

    if(user) return res.status(400).json({message: "User already Exists"})

    const hashPassword = await bcrypt.hash(password, 10)
     user = await userModel.create({
        name,
        email,
        password: hashPassword
    });

    genrateToken(user._id,res)

    res.status(201).json({
        user,
        message: "User Registered"
    })
});

export const loginUser = TryCatch(async(req,res)=>{
    const {email,password} = req.body;

    const user = await userModel.findOne({email})

    if(!user) return res.status(400).json({message: "No User Exists"})

    const comparePassword = await bcrypt.compare(password, user.password)

    if(!comparePassword) return res.status(400).json({message: "wrong password"})

    genrateToken(user._id,res)

    res.status(201).json({
        user,
        message: "User Loggedin"
    })
})

export const myProfile = TryCatch(async(req,res)=>{
   const user = await userModel.findById(req.user._id)

   res.json({
    user,
    message: "my profile"
   })
})

export const logoutUser = TryCatch(async(req,res)=>{
    res.cookie('token',"",{maxAge:0})

    res.json({
        message: "logout sucessfully"
    })
})

export const savetoPlaylist = TryCatch(async(req,res)=>{
    const user = await userModel.findById(req.user._id)

    if(user.playlist.includes(req.params.id)){
        const index = user.playlist.indexOf(req.params.id)

        user.playlist.splice(index,1)

        await user.save();
      return  res.json({message:"Removed from Playlist"})
    }

    user.playlist.push(req.params.id)
    await user.save();
      return  res.json({message:"Added To Playlist"})

})