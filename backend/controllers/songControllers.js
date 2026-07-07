import { log } from "console";
import albumModel from "../models/Album.js";
import TryCatch from "../utils/tryCatch.js";
import getDataUrl from "../utils/urlGenrator.js";
import cloudinary from "cloudinary"
import { songModel } from "../models/Song.js";
// import songModel  from "../models/Song.js";

export const createAlbum = TryCatch(async(req,res)=>{

    if(req.user.role!=="admin") return res.status(403).json({
        message:"Your are not admin"
    })

    const {title,description,} = req.body

    const file = req.file
    const fileUrl = getDataUrl(file)

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content)

    await albumModel.create({
        title,
        description,
        thumbnail:{
            id: cloud.public_id,
            url: cloud.secure_url
        }
    })
    
    res.json({
        message:"Album Added"
    })
})

export const getAllAlbums = TryCatch(async(req,res)=>{
    const albums = await albumModel.find()

    res.json(albums)
})

export const addSong = TryCatch(async(req,res)=>{
    console.log(req.body);
    if(req.user.role!=="admin") return res.status(403).json({
        message:"Your are not admin"
    })
 
     const {title,description,singer,album} = req.body

    const file = req.file
    const fileUrl = getDataUrl(file)

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content,{
    resource_type:"video"
    })

    await songModel.create({
        title,
        description,
        singer,
        audio:{
            id:cloud.public_id,
            url:cloud.secure_url
        },
        album    
    })
    console.log({
    title,
    description,
    singer,
    album
});
    res.json({
        message:"Song added"
    })
})

export const addThumbnail = TryCatch(async(req,res)=>{
    if(req.user.role !== "admin")return res.status(403).json({message:"You are not admin"})

         const file = req.file
    const fileUrl = getDataUrl(file)

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content)

    await songModel.findByIdAndUpdate(req.params.id,{
        thumbnail:{
            id:cloud.public_id,
            url:cloud.secure_url
        }
    },{new:true})
    res.json({
        message:"thumnail added"
    })
});

export const getAllSongs = TryCatch(async(req,res)=>{
    const songs = await songModel.find()

    res.json(songs)
});

export const getAllSongsByAlbum = TryCatch(async(req,res)=>{
    
    const album = await albumModel.findById(req.params.id)
    const songs = await songModel.find({album: req.params.id})

    res.json({album,songs})
})

export const deletSong = TryCatch(async(req,res)=>{
    const song = await songModel.findById(req.params.id)
    await song.deleteOne()

    res.json({message:"song Deleted"})
})

export const getSingleSong = TryCatch(async(req,res)=>{
    const song = await songModel.findById(req.params.id)

    res.json(song)
})