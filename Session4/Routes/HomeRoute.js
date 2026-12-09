const express = require("express");
const { HomeReponse, AboutReponse, ContactReponse } = require("../Controllers/HomeController");
const router = express.Router();

router.get("/", HomeReponse)
router.get("/home", HomeReponse)

router.get("/about", AboutReponse)

router.get("/contact", ContactReponse)


module.exports = router;