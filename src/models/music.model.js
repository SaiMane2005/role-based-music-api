const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true}
    ,
    uri:{
        type: String,
        required: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",//colllection name of user model which we have already created
        required: true
    }
});

const musicModel = mongoose.model('music', musicSchema);
module.exports = musicModel;//this line of code is used to export the musicModel variable, which contains the Mongoose model for the Music collection. By exporting it, we can import and use this model in other files, such as route handlers or controllers, to perform database operations related to music.