const UserModel = require("../Models/UserModel");

async function register(req, res) {
    // const registerBody = req.body;
    // const name = registerBody.name;
    // const email = registerBody.email;
    // const age = registerBody.age;
    // const gender = registerBody.gender;
    // const password = registerBody.password;

    const { name, email, age, gender, password } = req.body;

    // create the user object
    const userObject = UserModel({
        name,
        email,
        age,
        gender,
        password,
    });

    // talk to the database to store it
    try {
        const response = await userObject.save();
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: response,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "User registration failed",
            error: error,
        })
    }
}

async function login(req, res) {
    const {email, password} = req.body;

    try {
        const user = await findUserByEmail(email);

        if(!user || user === null || user === undefined) {
            return res.status(400).json({
                success: false,
                message: "User not found give the correct email",
            })
        } 

        const dbUserPassword = user.password;
        const inputPassword = password;

        if(dbUserPassword !== inputPassword) {
            return res.status(400).json({
                success: false,
                message: "Password is incorrect",
            })
        } else {
            return res.status(200).json({
                success: true,
                message: "User logged in successfully",
                data: user,
            })
        }


    } catch (Error) {
        res.status(500).json({
            success: false,
            message: "User login failed",
            error: Error,
        })
    }

}

async function findUserByEmail(searchedEmail) {
    const user = await UserModel.findOne({email: searchedEmail});
    return user;
}

module.exports = {
    register,
    login,
}