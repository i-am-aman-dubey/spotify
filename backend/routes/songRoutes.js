import express from "express";
import { isAuth } from "../middlerwares/isAuth.js";
import uploadFile from "../middlerwares/multer.js";
import { addSong, addThumbnail, createAlbum, deletSong, getAllAlbums, getAllSongs, getAllSongsByAlbum, getSingleSong } from "../controllers/songControllers.js";

const router = express.Router();

router.post("/album/new", isAuth, uploadFile, createAlbum);
router.get("/album/all", isAuth, getAllAlbums);
router.post("/new", isAuth, uploadFile, addSong);
router.post("/:id", isAuth, uploadFile, addThumbnail);
router.delete("/:id", isAuth, deletSong);
router.get("/single/:id", isAuth, getSingleSong);
router.get("/all", isAuth, getAllSongs);
router.get("/album/:id", isAuth, getAllSongsByAlbum);

export default router