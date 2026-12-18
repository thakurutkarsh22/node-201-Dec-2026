const express = require("express");
const { GetAllUsers, GetUserByGender, GetUserById } = require("../Controllers/UserActivityController");
const PasswordAuthMiddleware = require("../Middleware/PasswordAuthMiddleware");
const JWTAuthMiddleware = require("../Middleware/JWTAuthMiddleware");
const router = express.Router();


// user activity 
// 1. get all users
router.get("/", JWTAuthMiddleware,  GetAllUsers);

// 2. get user by gender
// way 1. query params -> ?gender=Male
router.get("/search",PasswordAuthMiddleware, GetUserByGender);


// way 2 - URL params 
// 3. get user by id
// https://pokeapi.co/api/v2/pokemon/3 || https://pokeapi.co/api/v2/pokemon/2

router.get("/search/:id", GetUserById);


module.exports = router;