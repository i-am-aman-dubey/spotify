import express from "express";
import dotenv from "dotenv";
import connectDb from "./database/db.js";
import cookieParser from "cookie-parser";
import cloudinary from "cloudinary";
import path from "path";
import cors from "cors";

dotenv.config()
cloudinary.v2.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API,
    api_secret: process.env.CLOUD_SECRET
})


const app = express();

const port = process.env.PORT
// useing middlewares//
app.use(express.json())
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://YOUR_NETLIFY_SITE.netlify.app"
    ],
    credentials: true
}));
app.use(cookieParser())

//importing routes//

import userRoutes from './routes/userRoutes.js';
import songRoutes from './routes/songRoutes.js'

//using routes //

app.use("/api/user", userRoutes)
app.use("/api/song", songRoutes)

const  __dirname = path.resolve();

app.use(express.static(path.join(__dirname,"/frontend/dist")))

app.use((req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

app.listen(port, ()=>{
    console.log(`server is running on http://localhost:${port} `)
    connectDb()
})