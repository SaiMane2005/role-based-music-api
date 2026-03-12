//app.js file is used to set up the Express application, configure middleware, and define routes for handling incoming requests. It serves as the central hub for our application's routing and middleware configuration. In this file, we will import necessary modules, create an instance of the Express application, and set up middleware for parsing JSON and cookies. We will also define routes for authentication-related operations by importing the authRoutes and mounting them on a specific path. Finally, we will export the app variable so that it can be used in other files, such as the server file where we will start the server and listen for incoming requests.
require("dotenv").config();
const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const musicRoutes = require('./routes/music.routes');
const app = express();//here we are creating an instance of express and storing it in a variable called app

app.use(express.json());//this line of code is used to parse the incoming request body as JSON. It allows us to access the data sent in the request body using req.body in our route handlers.
app.use(cookieParser());//this line of code is used to parse the cookies sent in the incoming requests. It allows us to access the cookies using req.cookies in our route handlers.

app.use('/api/auth', authRoutes);//this line of code is used to mount the authRoutes on the /api/auth path. It means that any request that starts with /api/auth will be handled by the authRoutes. For example, if we have a route defined in authRoutes as router.post('/register', registerUser), it will be accessible at /api/auth/register.
app.use('/api/music', musicRoutes);//this line of code is used to mount the musicRoutes on the /api/music path. It means that any request that starts with /api/music will be handled by the musicRoutes. For example, if we have a route defined in musicRoutes as router.get('/', getAllSongs), it will be accessible at /api/music/.

module.exports = app;//this line of code is used to export the app variable, which contains the instance of the Express application. By exporting it, we can import and use this app in other files, such as the server file where we will start the server and listen for incoming requests.