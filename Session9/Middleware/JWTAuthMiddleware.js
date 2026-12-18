const jwt = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;

function JWTAuthMiddleware(req, res, next) {
    const headers = req.headers; // { authorization: "Bearer <token>" }
    const authorization = headers.authorization; // "Bearer <token>"
    const token = authorization.split(" ")[1]; // <token>

    if(!token) {
        return res.status(401).json({ message: "Looks like you never logged in" });
    } else {
        // token is there 
        jwt.verify(token, JWT_SECRET, (error, decodedPayload) => {
            if(error) {
                return res.status(401).json({ 
                    message: "Unauthorized from middleware", 
                    error: error 
                });
            } else {
                // req is good 

                console.log(decodedPayload);
                next();
            }
        })
        
    }
}


module.exports = JWTAuthMiddleware;