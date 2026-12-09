const express = require('express');
require('dotenv').config()
const UserActivityRoute = require('./Routes/UserActivityRoute');
const HomeRoute = require('./Routes/HomeRoute');
const PORT = process.env.PORT;
const server = express(); // server creation in express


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


// create more endpoints to support more functionality 

// use supports all the methods like get, post, put, delete, patch, etc.
server.use("/api/v1/userActivity/users", UserActivityRoute);

server.listen(PORT, () => {
    console.log(`Thumbs up Server is running on port EXPRESS ${PORT}`);
});