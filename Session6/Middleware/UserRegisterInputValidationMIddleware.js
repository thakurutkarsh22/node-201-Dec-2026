const validateUserRegisterInput = require("../Validation/UserRegisterInputValidation");

function UserRegisterInputValidationMiddleware(req, res, next) {
   const registerBody = req.body;
   const validationResult = validateUserRegisterInput(registerBody);
   
   const {isValid, error} = validationResult;
   
   if(isValid) {
    // good request 
    next();
   } else {
    // bad request 
    return res.status(400).json({
        success: false,
        message: "Invalid input",
        error: error,
    })
   }
}

module.exports = UserRegisterInputValidationMiddleware;