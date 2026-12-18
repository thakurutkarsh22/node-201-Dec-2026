// IOC - inversion of control 
// DI - dependency injection 

const UserModel = require("../Models/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;

class AuthService {

    static async register(name, email, age, gender, password) {
         // create the user object - business logic
        const encryptedPassword = await this.encryptPassword(password);
        const userObject = UserModel({
            name,
            email,
            age,
            gender,
            password: encryptedPassword,
        });

        // talk to the database to store it
        try {
            const response = await userObject.save();
            return response;
        } catch (error) {
            throw error;
        }
    }

    static async login(email, password) {
        
        try {
            const user = await this.findUserByEmail(email);
            if(!user || user === null || user === undefined) {
                throw new Error("User not found give the correct email");
            }

            const dbUserPassword = user.password; // encrypted password - $2b$10$asdf1234
            const inputPassword = password; // asdf1234


            const isPasswordCorrect = await bcrypt.compare(inputPassword, dbUserPassword); // true or false
            
            if(!isPasswordCorrect) {
                throw new Error("Password is incorrect");
            } else {
                // generate the JWT TOKEN 
                const payload = {
                    name: user.name,
                    email: user.email,
                    age: user.age,
                    gender: user.gender,
                }
                const jwtToken = jwt.sign(payload, JWT_SECRET, {expiresIn: "10000"})

                return {
                    user: user,
                    token: jwtToken,
                }
            }
        } catch (error) {
            console.log("login service", "error", error);
            throw error;
        }
    }

    static async encryptPassword(plainTextPassword) {
        // plainTextPassword - asdf1234
        const saltRounds = 10;
        // encryptedPassword - $2b$10$asdf1234
        // even though 2 people have same password, they will have different encrypted passwords
        const encryptedPassword = await bcrypt.hash(plainTextPassword, saltRounds);
        return encryptedPassword;
    }

    static async findUserByEmail(searchedEmail) {
        const user = await UserModel.findOne({email: searchedEmail});
        return user;
    }


}


module.exports = AuthService;

/**
 * DEBUGGING 
 * 1. console.logs - one of the best ways 
 * 2. debugger point (red point on the left side of the code) - one of the best ways 
 * 
 * 
 */