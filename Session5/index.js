const express = require('express');
require('dotenv').config()
const UserActivityRoute = require('./Routes/UserActivityRoute');
const HomeRoute = require('./Routes/HomeRoute');
const BlogRoute = require('./Routes/BlogRoute');
const AuthRoute = require('./Routes/AuthRoute');
const PORT = process.env.PORT;
const mongoose = require('mongoose');
const server = express(); // server creation in express


// globle middlware to parse the body of the request 
server.use(express.json());


server.use("/", HomeRoute);

server.get("/fitness", (req, res, next) => {

    const payload = {
        name: "utkarsh express",
        age: 20,
        email: "utkarsh@gmail.com",
        address: {
            street: "123, Main Street",
            city: "Anytown",
            state: "CA",
            zip: "12345"
        },
        shouldSleepEightHours: true,
        hobbies: ["coding", "reading", "gaming"],
    }

    // json -> json.stringify / setting the header as well
    res.json(payload);

});

server.use("/api/v1/userActivity/users", UserActivityRoute);


// I want to introduce to new things - blogs - create blog, get blog, update blog, delete blog

server.use("/api/v1/blogs", BlogRoute);

// User registration and login - auth router 
server.use("/api/v1/auth", AuthRoute);


// we want to connect the node server to Database  
const databaseURL = "mongodb+srv://abcd:abcd@cluster0.c3u6pt8.mongodb.net"
const dbName = "Node-201-Dec"
const completeUrl = `${databaseURL}/${dbName}`

mongoose.connect(completeUrl).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.log(err);
});

server.listen(PORT, () => {
    console.log(`Thumbs up Server is running on port EXPRESS ${PORT}`);
});