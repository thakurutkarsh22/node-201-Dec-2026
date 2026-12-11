const express = require("express");
const { register, login } = require("../Controllers/AuthController");
const UserRegisterInputValidationMiddleware = require("../Middleware/UserRegisterInputValidationMIddleware");
const router = express.Router();

router.post("/register", UserRegisterInputValidationMiddleware, register);
router.post("/login", login);

module.exports = router;