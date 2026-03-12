const musicModel = require('../models/music.model');
const {uploadFile} = require('../services/storage.service');
const jwt = require('jsonwebtoken');
const albumModel = require('../models/album.model');

async function createMusic(req, res) {
    const {title}= req.body;
    const file = req.file;
    const result = await uploadFile(file);
    const music = await musicModel.create({
        title,
        uri: result,
        artist: req.user.id
    });
    res.status(201).json({
        message: 'Music created successfully',
        music:{
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist
        }
    })
}
async function createAlbum(req, res) {
    const {title, musics} = req.body;
        const album = await albumModel.create({
            title,
            musics: musics,
            artist: req.user.id
        });
        res.status(201).json({
            message: 'Album created successfully',
            album: {
                id: album._id,
                title: album.title,
                musics: album.musics,
                artist: album.artist
            }
        });
}
async function getAllMusic(req, res) {
    const musics = await musicModel.find().limit(20).populate('artist', 'username');
    res.status(200).json({
        message: 'Musics fetched successfully',
        musics: musics.map(music => ({
            id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist
        }))
    });
}
async function getAllAlbum(req, res) {
    const albums = await albumModel.find().select("title artist").populate('artist', 'username')
    res.status(200).json({
        message: 'Albums fetched successfully',
        albums: albums.map(album => ({
            id: album._id,
            title: album.title,
            musics: album.musics,
            artist: album.artist
        }))
    });
}
async function getAlbumById(req, res) {
    const {albumId} = req.params;
    const album = await albumModel.findById(albumId).populate('artist', 'username').populate('musics');

    if (!album) {
        return res.status(404).json({message: 'Album not found'});
    }
    res.status(200).json({
        message: 'Album fetched successfully',
        album: album,
    });
}









module.exports = {
    createMusic,
    createAlbum,
    getAllMusic,
    getAllAlbum,
    getAlbumById
};//this line of code is used to export an object that contains the createMusic function. By exporting it, we can import and use this function in other files, such as route handlers, to handle the creation of music entries in the database.
//here first we uplo