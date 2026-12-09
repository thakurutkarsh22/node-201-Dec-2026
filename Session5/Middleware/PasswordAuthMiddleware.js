require('dotenv').config()
const SECRET_PASSWORD = process.env.SECRET_PASSWORD;
function PasswordAuthMiddleware(req, res, next) {

    const header = req.headers; // { authorization: "" }
    const authorization = header.authorization; // ""

    if(authorization !== SECRET_PASSWORD) {
        // bad request 
        return res.status(401).json({ message: "Unauthorized from middleware" });
    } else {
        // good request 
        next();
    }
}


module.exports = PasswordAuthMiddleware;