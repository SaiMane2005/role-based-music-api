const mongoose=require("mongoose");
const musicModel = require("./music.model");

const albumSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    musics:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"music"
    }],
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
});
const albumModel=mongoose.model("album",albumSchema);
module.exports=albumModel;//this line of code is used to export the albumModel variable, which contains the Mongoose model for the Album collection. By exporting it, we can import and use this model in other files, such as route handlers or controllers, to perform database operations related to albums.