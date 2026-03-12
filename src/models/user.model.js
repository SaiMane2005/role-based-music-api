const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true ,
    },
    role: {
        type: String,
        enum: ['artist', 'user'],//this line of code is used to specify that the role field can only have one of the two values: 'admin' or 'user'. It ensures that any value assigned to the role field must be either 'admin' or 'user', and any other value will be considered invalid.
        default: 'user'
    }
});
const userModel = mongoose.model('user', userSchema);
module.exports = userModel;//this line of code is used to export the userModel variable, which contains the Mongoose model for the User collection. By exporting it, we can import and use this model in other files, such as route handlers or controllers, to perform database operations related to users.