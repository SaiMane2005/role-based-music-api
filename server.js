require('dotenv').config();//this line of code is used to load environment variables from a .env file into process.env. It allows us to access the environment variables defined in the .env file using process.env.VARIABLE_NAME in our application.
const app=require('./src/app');
const connectDB=require('./src/db/db');
connectDB();

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})