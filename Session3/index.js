const express = require('express');
const users = require('./userData');
const { HomeReponse, AboutReponse, ContactReponse } = require('./Controllers/HomeController');
const { GetAllUsers, GetUserByGender, GetUserById } = require('./Controllers/UserActivityController');
const PORT = 8089;
const server = express(); // server creation in express



server.get("/", HomeReponse)
server.get("/home", HomeReponse)

server.get("/about", AboutReponse)

server.get("/contact", ContactReponse)

server.get("/fitness", (req, res) => {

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

// user activity 
// 1. get all users

server.get("/api/v1/userActivity/users", GetAllUsers);

// 2. get user by gender
// way 1. query params -> ?gender=Male
server.get("/api/v1/userActivity/users/search", GetUserByGender);


// way 2 - URL params 
// 3. get user by id
// https://pokeapi.co/api/v2/pokemon/3 || https://pokeapi.co/api/v2/pokemon/2

server.get("/api/v1/userActivity/users/search/:id", GetUserById);

server.listen(PORT, () => {
    console.log(`Thumbs up Server is running on port EXPRESS ${PORT}`);
});