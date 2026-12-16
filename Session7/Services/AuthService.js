// IOC - inversion of control 
// DI - dependency injection 

const UserModel = require("../Models/UserModel");

class AuthService {

    static async register(name, email, age, gender, password) {
         // create the user object - business logic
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

            const dbUserPassword = user.password;
            const inputPassword = password;

            if(dbUserPassword !== inputPassword) {
                console.log("login service", "password is incorrect");
                throw new Error("Password is incorrect");
            }

            return user;
        } catch (error) {
            console.log("login service", "error", error);
            throw error;
        }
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