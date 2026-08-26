import { Router } from "express";
import {  createSongController, deleteSongController, getSongsController } from "../controller/song.controller.js";
import { upload } from "../middleware/upload.js";

const router = Router()
router.get('/',getSongsController)
router.post('/create-songs',upload.single("audio"),createSongController)
router.delete("/delete-songs/:id", deleteSongController);
export default router;  