const Joi = require("joi");

const userRegisterInputValidation = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    age: Joi.number().min(18).max(100).required(),
    gender: Joi.string().valid("male", "female").required(),
    password: Joi.string().min(8).max(100).required(),
});


//**
// Register body from the postman 
//  {
    // "name": "aman",
    // "email": "aman@gmail.com",
    // "age": 21,
    // "gender": "male",
    // "password": "asdf1234",

    // "asfbasdkjfgasd": "asfjashldfjasldf",
    // "asdfsadfasdf": "asfasfas",
    // "garbage": "garbage value"
// 
//  */

function validateUserRegisterInput(registerBody) {
    const {error} = userRegisterInputValidation.validate(registerBody);
    if(error) {
        return {
            isValid: false,
            error: error
        }
    } else {
        return {
            isValid: true,
            error: null
        }
    }
}

module.exports = validateUserRegisterInput;