const UserModel = require("../Models/UserModel");
const AuthService = require("../Services/AuthService");

async function register(req, res) {
    const { name, email, age, gender, password } = req.body;


    // talk to the database to store it
    try {
        const response = await AuthService.register(name, email, age, gender, password);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: response,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "User registration failed",
            error: error.message,
        })
    }
}

async function login(req, res) {
    const {email, password} = req.body;

    try {
        const user = await AuthService.login(email, password);
        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            data: user,
        })
    } catch (Error) {
        console.log("login controller", "error", Error);
        res.status(500).json({
            success: false,
            message: "User login failed",
            error: Error.message,
        })
    }

}



module.exports = {
    register,
    login,
}