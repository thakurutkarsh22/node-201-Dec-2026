const users = require("../userData");


function GetAllUsers (req, res, next) {
    const data = users;
    res.json(data);
}

function GetUserByGender (req, res) {
    const queryParams = req.query; // { gender: "Male" }
    const serarchedGender = queryParams.gender.toLocaleLowerCase(); // "male"

    const filteredUsers = users.filter((user) => {
        const userGender = user.gender.toLocaleLowerCase(); // "male"
        if(userGender === serarchedGender) {
            return true;
        } else {
            return false;
        }
    });

    res.json(filteredUsers);
}

function GetUserById (req, res) {
    const urlParams = req.params; // { id: "3" }
    const userId = urlParams.id; // "3"

    const filteredUser = users.find((user) => user.id === parseInt(userId));

    if(!filteredUser) {
        return res.status(200).json({ message: "User not found" });
    } else {
        res.status(200).json(filteredUser);
    }
}


module.exports = {
    GetAllUsers,
    GetUserByGender,
    GetUserById
}