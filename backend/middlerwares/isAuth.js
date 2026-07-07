import jwt from 'jsonwebtoken';
import userModel from '../models/User.js';

export const isAuth = async(req,res,next)=>{
    try {
        const token = req.cookies.token

        if(!token)return res.status(403).json({message: "please login"})

        const decodedData = jwt.verify(token, process.env.JWT_SECRET)

        if(!decodedData)return res.status(403).json({message: "token expired"})

        req.user = await userModel.findById(decodedData.id)

        next();
    } catch (error) {
        res.status(500).json({
            message: "please login"
        })
        
    }
}