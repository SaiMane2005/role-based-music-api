const express=require('express');
const musicController = require('../controllers/music.controller');
const multer = require('multer');
const authMiddlewares = require('../../middlewares/auth.middleware.js');
const upload = multer({
    storage: multer.memoryStorage(),
 });

const router=express.Router();

router.post("/upload",authMiddlewares.authArtist,upload.single('music'), musicController.createMusic);
//uplload single('music') means we are expecting a single file and convert into buffer and store in memory, then we can access it in the controller using req.file
router.post("/album", authMiddlewares.authArtist, musicController.createAlbum);
router.get("/",authMiddlewares.authUser, musicController.getAllMusic);
router.get("/album",authMiddlewares.authUser, musicController.getAllAlbum);
router.get("/album/:albumId",authMiddlewares.authUser, musicController.getAlbumById);
module.exports=router;
//in this code we use multer