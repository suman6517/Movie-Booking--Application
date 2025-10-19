const express = require('express');
const env = require('dotenv');
const mongoose = require('mongoose');
const MovieRoutes = require('./routes/movie-route.js');

env.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

MovieRoutes(app);

app.listen(process.env.PORT, async () => {
    // this callback gets execcuted, once we successfully start the server on the given port
    console.log(`Server started on Port ${process.env.PORT} !!`);

    try 
    {
        mongoose.connect(`${process.env.MONGO}/MovieBooking`);
        console.log("Database Connection Successfull");
        
    } 
    catch (error) 
    {
        console.log("Database Connection Failed");
        console.log(error);
        
    }
});